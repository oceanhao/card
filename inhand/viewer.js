// One indexed mesh for the articulated hand, one range per object.
// Each joint takes its world pose from the simulation. Positions are in mm.
const vertex = `#version 300 es
layout(location=0) in vec3 local;
layout(location=1) in vec3 normal;
layout(location=2) in vec2 ids;
uniform vec3 center[21], tint[32], finish[32];
uniform vec4 rotation[21], objectRotation;
uniform mat3 camera;
uniform float distanceToEye;
flat out float link;
out vec3 N, V, color, surface;
out float shade, across;

vec3 turn(vec4 q, vec3 v) {
  return v + 2. * cross(q.yzw, cross(q.yzw, v) + q.x * v);
}
float occlusion(vec3 d, float r) {
  float d2 = max(dot(d,d), 1.);
  return clamp(r*r/d2-.045, 0., 1.) * max(dot(N,d), 0.) * inversesqrt(d2);
}

void main() {
  link = ids.x;
  int body = int(ids.x);
  int mat = int(ids.y);
  vec4 q = body == 20 ? objectRotation : rotation[body];
  vec3 p = center[body] + turn(q,local/64.);
  N = turn(q,normal);
  color = tint[mat];
  surface = finish[mat];
  vec3 view = (p - vec3(11.,-6.,104.)) * camera;
  V = distanceToEye*camera[2] - (p - vec3(11.,-6.,104.));
  gl_Position = vec4(view.xy*3.865, -2.*view.z, distanceToEye-view.z);

  float shadow = 0.;
  for (int i=3; i<20; ++i) shadow += occlusion(center[i]-p, i==6 || i==10 ? 11. : 8.7);
  if (body != 20) shadow += occlusion(center[20]-p, 24.);
  shade = exp2(-.78*shadow) * smoothstep(-12.,23.,p.z);
  across = dot(p-center[20], camera[0] + .24*camera[1]);
}`

const fragment = `#version 300 es
precision highp float;
in vec3 N, V, color, surface;
in float shade, across;
uniform float cut, side;
uniform bool picking;
flat in float link;
out vec4 pixel;

void main() {
  if (side != 0.) {
    float grain = fract(52.982 * fract(dot(gl_FragCoord.xy, vec2(.06711056,.00583715))));
    float mixAt = smoothstep(-.5,.5,cut - across*.0014);
    if ((grain-mixAt)*side < 0.) discard;
  }
  if (picking) {
    float depth = floor(gl_FragCoord.z*65535.+.5);
    pixel = vec4(link, floor(depth/256.), mod(depth,256.), 255.)/255.;
    return;
  }
  vec3 n=normalize(N), v=normalize(V);
  vec3 key=vec3(-.53,-.41,.742), back=vec3(.15,.82,.55);
  vec3 r=reflect(-v,n);
  float metal=surface.y, gloss=1.-surface.x;
  float rim=1.-max(dot(n,v),0.);
  vec3 base=color*color;
  vec3 diffuse=vec3(.26,.33,.44)+.17*n.z
    + vec3(1.02,1.,.98)*max(0.,dot(n,key))
    + vec3(.36,.49,.7)*max(0.,dot(n,back));
  float strip=smoothstep(.9-.2*surface.x,1.,dot(r,key));
  float window=smoothstep(.89,1.,dot(r,back));
  float sheen=smoothstep(.45,.48,r.z)-smoothstep(.53,.66,r.z);
  vec3 softbox=vec3(.32,.41,.58)*(.6+.6*r.z)
    + vec3(1.,.98,.94)*(strip*strip*4.+sheen*1.5)
    + vec3(.68,.86,1.)*window*window*4.5;
  vec3 spec=mix(vec3(.042),base,metal)*gloss*gloss;
  vec3 c=base*diffuse*(1.-.72*metal)+softbox*spec;
  c += (vec3(.25,.43,.7)+.55*softbox)*rim*rim*rim*gloss;
  c = c*shade + base*surface.z;
  c = sqrt(c*(2.51*c+.03)/(c*(2.43*c+.59)+.14));
  if (side != 0.) c += vec3(.08,.14,.17)*(1.-smoothstep(0.,.5,abs(cut)));
  pixel=vec4(c,1.);
}`

function program(gl) {
  const id = gl.createProgram()
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
    const shader = gl.createShader(type)
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(id, shader)
    gl.deleteShader(shader)
  }
  gl.linkProgram(id)
  if (!gl.getProgramParameter(id, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(id))
  gl.useProgram(id)
  return id
}

function blendRotations(out, a, b, t) {
  for (let i = 0; i < out.length; i += 4) {
    let dot = 0, length = 0
    for (let j = i; j < i + 4; j++) dot += a[j] * b[j]
    const w = dot < 0 ? -t : t
    for (let j = i; j < i + 4; j++) {
      out[j] = a[j] * (1-t) + b[j] * w
      length += out[j]*out[j]
    }
    const scale = 1 / Math.sqrt(length)
    for (let j = i; j < i + 4; j++) out[j] *= scale
  }
}

export function renderer(gl, assets) {
  const id = program(gl)
  const location = name => gl.getUniformLocation(id, name)
  const {ranges, vertices, indices, colors} = assets
  const buffer = (type, data) => {
    gl.bindBuffer(type, gl.createBuffer())
    gl.bufferData(type, data, gl.STATIC_DRAW)
  }
  buffer(gl.ARRAY_BUFFER, vertices)
  buffer(gl.ELEMENT_ARRAY_BUFFER, indices)
  for (const [slot, size, type, offset] of [[0,3,gl.SHORT,0],[1,3,gl.BYTE,6],[2,2,gl.UNSIGNED_BYTE,9]]) {
    gl.enableVertexAttribArray(slot)
    gl.vertexAttribPointer(slot, size, type, slot === 1, 12, offset)
  }
  for (const [uniform, channel] of [['tint',0],['finish',3]]) {
    gl.uniform3fv(location(uniform), colors.flatMap(c => c.slice(channel, channel+3).map(x => x/255)))
  }
  gl.enable(gl.DEPTH_TEST)
  gl.enable(gl.CULL_FACE)
  const center = location('center'), rotation = location('rotation'), camera = location('camera')
  const side = location('side'), cut = location('cut'), objectRotation = location('objectRotation')
  const p = new Float32Array(63), q = new Float32Array(84), axes = new Float32Array(9)

  function object(hand, direction) {
    const i = hand.index, a = hand.rot
    gl.uniform4f(objectRotation, a[80], a[81], a[82], a[83])
    gl.uniform1f(side, direction)
    gl.drawElements(gl.TRIANGLES, ranges[i+1] - ranges[i], gl.UNSIGNED_SHORT, ranges[i]*2)
  }

  const picking = location('picking'), distanceToEye = location('distanceToEye')
  let distance, current, previous, phase, target

  // Draw the same geometry through a one-pixel viewport, including occlusion.
  // Only taps pay for readback. The normal animation does not allocate a pick buffer.
  function pick(x, y) {
    if (!current || gl.isContextLost()) return null
    if (!target) {
      target = gl.createFramebuffer()
      gl.bindFramebuffer(gl.FRAMEBUFFER, target)
      for (const [format, slot] of [[gl.RGBA8,gl.COLOR_ATTACHMENT0],[gl.DEPTH_COMPONENT24,gl.DEPTH_ATTACHMENT]]) {
        const buffer = gl.createRenderbuffer()
        gl.bindRenderbuffer(gl.RENDERBUFFER, buffer)
        gl.renderbufferStorage(gl.RENDERBUFFER, format, 1, 1)
        gl.framebufferRenderbuffer(gl.FRAMEBUFFER, slot, gl.RENDERBUFFER, buffer)
      }
      gl.bindRenderbuffer(gl.RENDERBUFFER, null)
    } else gl.bindFramebuffer(gl.FRAMEBUFFER, target)
    const w = gl.drawingBufferWidth, h = gl.drawingBufferHeight
    gl.viewport(-Math.floor(x*w), -Math.floor((1-y)*h), w, h)
    gl.uniform1i(picking, 1)
    paint()
    gl.bindFramebuffer(gl.FRAMEBUFFER, null)
    gl.viewport(0, 0, w, h)
    gl.uniform1i(picking, 0)
    const dx = (2*x-1)/3.865, dy = (1-2*y)/3.865
    const direction = [0,1,2].map(i => dx*axes[i] + dy*axes[i+3] - axes[i+6])
    const eye = [11,-6,104].map((c,i) => c + distance*axes[i+6])
    const object = previous && phase < .5 ? previous : current
    // A tap inside the open centre of Tetra or Halo still selects the object.
    const delta = eye.map((c,i) => c + direction[i]*distance - p[60+i])
    const t = -delta.reduce((v,c,i) => v+c*direction[i],0)/(1+dx*dx+dy*dy)
    const hole = object.index < 2 && Math.hypot(...delta.map((c,i) => c+t*direction[i])) < 23
    // Resolve only a completed tap. Dragging never waits for GPU readback.
    return () => {
      const data = new Uint8Array(4)
      gl.bindFramebuffer(gl.FRAMEBUFFER, target)
      gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,data)
      gl.bindFramebuffer(gl.FRAMEBUFFER, null)
      if (!data[0]) return hole ? {body:20} : null
      const depth = 2*(data[1]*256+data[2])/65535-1
      const z = distance*depth/(depth-2)
      const point = eye.map((c,i) => c+(distance-z)*direction[i])
      return {body:data[0], point, direction, side:x < .5 ? 1 : -1}
    }
  }

  let lastYaw, lastPitch
  function draw(hand, outgoing, t, yaw, pitch) {
    current = hand
    previous = outgoing
    phase = t
    const a = 1.04 + yaw, e = .62 + pitch
    const c = Math.cos(a), s = Math.sin(a), h = Math.sin(e), k = Math.cos(e)
    axes[0] = c; axes[1] = s
    axes[3] = -s*h; axes[4] = c*h; axes[5] = k
    axes[6] = s*k; axes[7] = -c*k; axes[8] = h
    distance = 558 + 48*(1-Math.cos(yaw)) + 65*Math.abs(pitch)
    if (yaw !== lastYaw || pitch !== lastPitch) {
      const floor = [18,-32,-104]
      const dot = k => floor[0]*axes[k]+floor[1]*axes[k+1]+floor[2]*axes[k+2]
      const scale = 193.25 / (distance-dot(6))
      const style = gl.canvas.parentElement?.style
      style?.setProperty('--base-x', (50+dot(0)*scale)+'%')
      style?.setProperty('--base-y', (50-dot(3)*scale)+'%')
      style?.setProperty('--base-h', (3+17*h)+'%')
      lastYaw = yaw
      lastPitch = pitch
    }
    gl.uniform1f(distanceToEye, distance)
    gl.uniformMatrix3fv(camera, false, axes)
    if (previous) {
      const t = phase*phase*(3 - 2*phase)
      for (let i = 0; i < p.length; i++) p[i] = 1000*(previous.pos[i]*(1-t) + current.pos[i]*t)
      blendRotations(q, previous.rot, current.rot, t)
    } else {
      for (let i = 0; i < p.length; i++) p[i] = 1000 * current.pos[i]
      q.set(current.rot)
    }
    gl.uniform3fv(center, p)
    gl.uniform4fv(rotation, q)
    gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight)
    paint()
  }

  function paint() {
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
    gl.uniform1f(side, 0)
    gl.drawElements(gl.TRIANGLES, ranges[0], gl.UNSIGNED_SHORT, 0)
    if (previous && phase > .22 && phase < .78) {
      gl.uniform1f(cut, (phase - .5)*2.25)
      object(previous, 1)
      object(current, -1)
    } else object(previous && phase <= .22 ? previous : current, 0)
  }
  return {draw, pick}
}
