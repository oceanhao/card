import createModule from './mujoco.js'
import policy from './policy.js'

async function inflate(name) {
  const response = await fetch(new URL(name, import.meta.url))
  if (!response.ok) throw Error('Missing InHand asset')
  const stream = response.body.pipeThrough(new DecompressionStream('gzip'))
  return new Response(stream).arrayBuffer()
}

// Transposed byte deltas, decoded once for all twelve objects.
function unpack(buffer, offset, count, stride) {
  const data = new Uint8Array(buffer, offset, count * stride)
  const out = new Uint8Array(data.length)
  for (let col = 0, k = 0; col < stride; col++) {
    for (let i = col, sum = 0; i < out.length; i += stride) out[i] = sum += data[k++]
  }
  return out
}

function studio(buffer) {
  let offset = new DataView(buffer).getUint32(0, true)
  const header = new TextDecoder().decode(new Uint8Array(buffer, 4, offset - 4))
  const {v, n, colors, items, ranges} = JSON.parse(header)
  const vertices = unpack(buffer, offset, v, 12)
  offset += vertices.length
  const indices = unpack(buffer, offset, n, 2)
  offset += indices.length
  for (const item of items) {
    item.scene = new Uint8Array(buffer, offset, item.length)
    offset += item.length
  }
  if (offset !== buffer.byteLength) throw Error('Invalid InHand asset')
  return {items, colors, ranges, vertices, indices}
}

export async function load() {
  const [mj, assets] = await Promise.all([
    inflate('mj332.bin').then(wasmBinary => createModule({wasmBinary})),
    inflate('studio.bin').then(studio)
  ])
  if (mj._version() !== 332) throw Error('Incompatible physics engine')
  return {mj, assets}
}

export class Hand {
  constructor(mj, assets, index) {
    const {scene, parts} = assets.items[index]
    this.index = index
    this.parts = parts
    this.mj = mj
    const addr = mj._malloc(scene.length)
    mj.HEAPU8.set(scene, addr)
    this.id = mj._world_create(addr, scene.length)
    mj._free(addr)
    if (!this.id) throw Error('Cannot load InHand scene')
    const memory = mj.HEAPU8.buffer
    const ptr = new Uint32Array(memory, this.id, 25)
    const array = (i, n) => new Float64Array(memory, ptr[i], n)
    this.q = array(11, ptr[0])
    this.v = array(12, ptr[1])
    this.ctrl = array(16, ptr[6])
    this.pos = array(17, ptr[2] * 3)
    this.rot = array(18, ptr[2] * 4)
    this.clock = array(23, 1)
    // MuJoCo 3.3.2 / wasm32: time and energy[2] precede two buffer pointers.
    // Validate the mjData layout against the exported views before writing.
    const data = new Uint32Array(memory, ptr[23] + 32, 21)
    if (data[0] !== ptr[11] || data[5] !== ptr[16] || data[17] !== ptr[17] || data[18] !== ptr[18])
      throw Error('Incompatible mjData layout')
    this.torque = new Float64Array(memory, data[6], ptr[1])
    this.force = new Float64Array(memory, data[7], ptr[2]*6)
    this.com = new Float64Array(memory, data[20], ptr[2]*3)
    this.q.set(policy(0, parts, 3.8, this.q, this.v))
    mj._world_forward(this.id)
  }

  push({body, point, direction, side}) {
    // A tap on the fixed stand transmits to the first movable link.
    const link = Math.max(2, body)
    const strength = link < 3 ? 6 : link < 11 ? 1.65 : 4.8
    const [fx,fy,fz] = direction.map(c => c*strength)
    const [x,y,z] = point.map((c,i) => c*.001 - this.com[3*link+i])
    this.force.fill(0)
    this.pulse = {step:0, offset:6*link, side,
      wrench:[fx,fy,fz, y*fz-z*fy, z*fx-x*fz, x*fy-y*fx]}
  }

  // Smooth, bounded force and wrist torque, timed in 1 ms physics steps.
  applyPush() {
    const tap = this.pulse
    const gain = Math.sin(Math.PI * ++tap.step / 140)**2
    this.torque[0] = tap.side * 2.82 * gain
    this.torque[1] = -1.8 * gain
    for (let i=0; i<6; i++) this.force[tap.offset+i] = gain*tap.wrench[i]
    if (tap.step === 140) {
      this.torque.fill(0)
      this.force.fill(0)
      this.pulse = null
    }
  }

  advance(steps) {
    const {ctrl, clock, parts, q, v, mj, id} = this
    for (let i = 0; i < steps; i++) {
      if (this.pulse) this.applyPush()
      ctrl.set(policy(clock[0], parts, 3.8, q, v))
      mj._world_step(id)
    }
  }

  dispose() {
    this.mj._world_destroy(this.id)
  }
}
