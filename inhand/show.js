const root = document.querySelector('#inhand')
const stage = root.querySelector('.stage')
const canvas = stage.querySelector('canvas')
const reduce = matchMedia('(prefers-reduced-motion: reduce)')
const names = ['Tetra', 'Halo', 'Chip', 'Amanita', 'Arcade', 'Baton', 'Hi-Five', 'Marker', 'Puff', 'Dice', 'Hoops', 'Axle']
const interval = 3800, duration = 560
let paused = reduce.matches || !!navigator.connection?.saveData
let visible = false, running, loading, pointer
let yaw = 0, pitch = 0

async function start() {
  const gl = canvas.getContext('webgl2', {alpha:true, antialias:true, powerPreference:'low-power'})
  if (!gl) throw Error('WebGL 2 unavailable')
  const [{load, Hand}, {renderer}] = await Promise.all([import('./motion.js'), import('./viewer.js')])
  const {mj, assets} = await load()
  const count = assets.items.length
  let view = renderer(gl, assets)
  let current = new Hand(mj, assets, 0), previous = null, target = 0
  let age = 0, change = 0, fraction = 0, last = 0, frame = 0, lost = false
  function label() {
    stage.setAttribute('aria-label', 'InHand · ' + names[current.index] + ' · ' + (current.index+1) + ' / ' + count)
  }
  function request() {
    if (frame || !visible || document.hidden || lost) return
    frame = requestAnimationFrame(render)
  }
  function wake() {
    last = 0
    request()
  }
  function select(delta) {
    target = (target + delta + count) % count
    request()
  }
  function tap(hit) {
    if (!hit || lost) return
    age = 0
    if (hit.body === 20) return select(1)
    current.push(hit)
    previous?.push(hit)
    if (paused) {
      paused = false
      wake()
    }
  }
  function render(now) {
    frame = 0
    if (!visible || document.hidden || lost) return
    const dt = last ? Math.min(now - last, 50) : 0
    last = now
    if (!paused) age += dt
    if (age >= interval && !pointer && target === current.index) select(1)
    if (!previous && target !== current.index) {
      previous = current
      current = new Hand(mj, assets, target)
      age = change = 0
      label()
    }
    if (!paused) {
      fraction += dt*.82
      const steps = Math.floor(fraction)
      fraction -= steps
      current.advance(steps)
      previous?.advance(steps)
    }
    if (previous) {
      change += dt
      if (change >= duration || reduce.matches) {
        previous.dispose()
        previous = null
      }
    }
    view.draw(current, previous, change/duration, yaw, pitch)
    if (!root.classList.contains('ready')) {
      root.classList.remove('standby')
      root.classList.add('ready')
    }
    if (!paused || previous || target !== current.index) request()
    else last = 0
  }
  function resize() {
    const size = Math.max(1, Math.round(Math.min(740, stage.clientWidth*Math.min(1.75, devicePixelRatio))))
    if (canvas.width !== size) canvas.width = canvas.height = size
    request()
  }
  canvas.addEventListener('webglcontextlost', e => {
    e.preventDefault()
    lost = true
    cancel()
    root.classList.remove('ready')
  })
  canvas.addEventListener('webglcontextrestored', () => {
    view = renderer(gl, assets)
    lost = false
    wake()
  })
  new ResizeObserver(resize).observe(stage)
  document.addEventListener('visibilitychange', () => { cancel(); wake() })
  label()
  resize()
  view.draw(current, null, 0, yaw, pitch)
  running = {wake, select, tap, pick:(x,y)=>view.pick(x,y), orbit() { age = 0; request() }}
  return running
}

function activate() {
  return loading ??= start().catch(() => {
    root.classList.remove('standby', 'ready')
    stage.removeAttribute('tabindex')
    stage.removeAttribute('role')
  })
}
function cancel() {
  pointer = null
  stage.classList.remove('dragging')
}
stage.onpointerdown = e => {
  if (!e.isPrimary) return cancel()
  if (e.button !== 0) return
  const box = stage.getBoundingClientRect()
  const x = (e.clientX-box.left)/box.width, y = (e.clientY-box.top)/box.height
  // Record the visible surface on press, before the object rotates away.
  const hit = running ? running.pick(x,y) : activate().then(app => app?.pick(x,y))
  pointer = {id:e.pointerId, x, y, hit, left:e.clientX, top:e.clientY, size:box.width,
    threshold:e.pointerType==='mouse' ? 4 : 7, yaw, pitch}
  stage.setPointerCapture(e.pointerId)
}
stage.onpointermove = e => {
  const p = pointer
  if (!p || p.id !== e.pointerId) return
  const dx = e.clientX-p.left, dy = e.clientY-p.top
  if (!p.dragging && Math.hypot(dx,dy) < p.threshold) return
  p.dragging = true
  if (!stage.classList.contains('dragging')) stage.classList.add('dragging')
  yaw = p.yaw - 5.1*dx/p.size
  pitch = Math.max(-.55, Math.min(.90, p.pitch + 2.9*dy/p.size))
  running?.orbit()
}
stage.onpointerup = async e => {
  const p = pointer
  if (!p || p.id !== e.pointerId) return
  stage.onpointermove(e)
  cancel()
  if (p.dragging) return
  const hit = (await p.hit)?.()
  if (!hit) return
  running.tap(hit)
  stage.style.setProperty('--x', p.x*100+'%')
  stage.style.setProperty('--y', p.y*100+'%')
  stage.classList.remove('touch')
  void stage.offsetWidth
  stage.classList.add('touch')
}
stage.onpointercancel = stage.onlostpointercapture = cancel
stage.onkeydown = async e => {
  if (e.altKey || e.ctrlKey || e.metaKey || e.repeat) return
  if (!['ArrowLeft','ArrowRight','Enter',' ','Home'].includes(e.key)) return
  e.preventDefault()
  const app = await activate()
  if (!app) return
  if (e.key === ' ') { paused = !paused; app.wake() }
  else if (e.key === 'Home') { yaw = pitch = 0; app.orbit() }
  else app.select(e.key === 'ArrowLeft' ? -1 : 1)
}
reduce.addEventListener('change', () => {
  if (reduce.matches) { paused = true; running?.wake() }
})
stage.tabIndex = 0
stage.setAttribute('role','group')
root.classList.add('standby')
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting
  if (running) running.wake()
  else if (visible && !paused) activate()
}).observe(root)
