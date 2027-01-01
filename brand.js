const canvas = document.querySelector('h1 canvas')
const ink = canvas.getContext('2d')
const reduce = matchMedia('(prefers-reduced-motion: reduce)')
const width = 660, height = 404
const colors = ['#68bcff','#67e9bb','#ff7d88','#bb9bff']
const chars = 'ABCEFGHKLMNPRSTUVWXZabdfghkmnprstx023456789+*#=%&?<>'
let seed = 472
const random = () => (seed = Math.imul(16807,seed) >>> 0) / 4294967296
const glyph = () => chars[Math.floor(random()*chars.length)]
const blocks = [], cells = []

function add(path, color, strength=1, size=11) {
  blocks.push({path,color:colors[color],strength,size})
}
// A glass planet, drawn on the same type grid as the wordmark.
function dot(x,y,size,color,alpha=1,value=glyph()){
  cells.push({x,y,size,color,alpha,value})
}
const palette=['#77edff','#77e9ba','#ffe09c','#ff9494','#ff84cf','#b299ff','#7ca3ff','#83ddff']
function hue(i){
  const t=(i+8)%8
  return palette[Math.floor(t)]
}
function orbit(front){
  for(let i=0;i<192;i++){
    const t=i*Math.PI/96
    const x=181*Math.cos(t),y=35*Math.sin(t)
    if((y>0)!==front)continue
    const a=330+x*.972+y*.234,b=112-x*.234+y*.972
    if(!front&&Math.hypot(a-330,b-112)<94)continue
    const value=['+','·','•','*','+','•'][Math.floor(random()*6)]
    dot(a,b,Math.round(Math.abs(y)/7)+8.5,hue(x/48+3.85),.86+.14*random(),value)
  }
}
orbit(false)
for(let j=-13;j<=13;j++) for(let i=-20;i<=20;i++){
  const x=i/20,y=j/13
  const d=Math.hypot(x,y)
  if(d>1.015)continue
  const h=x+.19*y+.06*Math.cos(5*y),u=330+i*4.7,v=110+j*7.2
  const t=random(),border=Math.abs(h)+t*.17
  const rim=Math.max(0,1-6*(1-d))
  const sky=h<0?['#84dfff','#52c8ff','#5fe9de','#86ffe2']:['#9485ff','#b5a0ff','#ea94f7','#93b7ff']
  let color=sky[Math.min(3,Math.max(0,Math.floor(1.8+y*1.9+t*.6)))]
  let alpha=h<0?.61+.34*t:.17+.28*t
  if(border<.28){color=hue(t*4.9+1);alpha*=.86}
  if(t>.95&&h>.05&&v<122){color='#ffecca';alpha=.94}
  // Sunrise and a crescent in the same sky.
  const sun=Math.hypot(x+.43,y+.39)
  if(sun<.245){color=y<-.4?'#fff3a0':'#ffbb5b';alpha=.94}
  else if(sun<.31)alpha=.29
  const moon=Math.hypot(x-.424,y+.366)
  if(moon<.26){color='#ffebad';alpha=1}
  if(Math.hypot(x-.527,y+.46)<.196){color='#7993ff';alpha=.18}
  if((i>-16&&i<-6&&j===-2)||(i>-15&&i<-8&&j===-3)||(i>-14&&i<-10&&j===-4)){
    color='#effaff';alpha=.99
  }
  if(y>.12+.17*Math.sin(5*x-.4)+.08*Math.sin(11*x)){
    color=hue(4+x*2+3*y+t*.4)
    alpha=.5+.41*t
  }
  if(d>.87){color=hue(Math.atan2(y,x)*1.24+4.4);alpha=.8+.17*t}
  if(rim>.72||(d>.86&&x<0&&y<-.2)){color='#edfbff';alpha=.97}
  const gap=v-112+(u-330)*.24-36*Math.sqrt(1-.24*x*x)
  if(Math.abs(gap)<9)alpha*=.14
  if(gap>8&&gap<18)alpha*=.4
  dot(u,v,7.7,color,alpha,color==='#ffebad'||color==='#ffbb5b'||color==='#fff3a0'?'#':glyph())
}
orbit(true)
function star(x,y,n,color) {
  for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++){
    if(Math.abs(i)+Math.abs(j)>n||i*j!==0&&Math.abs(i)+Math.abs(j)>n/2)continue
    const w=(Math.abs(i)+Math.abs(j))/n
    dot(x+i*5.2,y+j*6.1,9,color,1-.56*w,w>.65?'·':w>.3?'+':'*')
  }
}
star(194,59,3,'#90dfff')
star(461,146,3,'#fbc67f')
star(508,111,1,'#bba2ff')
star(231,184,1,'#89edcd')
star(408,27,1,'#fff8d2')
star(108,110,1,'#ff9bb8')
star(335,47,1,'#fcdac0')
star(393,104,1,'#c8daff')
dot(177,172,8,'#ffb08d',.92,'*')
dot(454,45,9,'#9aeaff',.85,'+')
dot(551,60,8,'#ff96c7',.8,'*')
dot(268,31,7,'#97e9f9',.95,'·')

const letters = [
  'M0 26 26 0H130V32H39L34 37V119L39 124H130V156H26L0 130Z',
  'M0 156V27L27 0H105L132 27V156H98V104H34V156ZM34 73H98V38L92 32H40L34 38Z',
  'M0 0H108L134 26V78L111 101L139 156H101L73 104H34V156H0ZM34 32V73H94L100 67V38L94 32Z',
  'M0 0H102L135 33V123L102 156H0ZM34 32V124H88L101 111V45L88 32Z'
]
letters.forEach((outline,index)=>{
  const path=new Path2D()
  path.addPath(new Path2D(outline),new DOMMatrix().translate(27+index*157,238))
  add(path,index,1,12.6)
})

for (const block of blocks) {
  const {path,color,strength,size}=block
  const step=size*.637
  for(let y=size/2;y<height;y+=size*.922) for(let x=step/2;x<width;x+=step){
    if (!ink.isPointInPath(path,x,y,'evenodd'))continue
    cells.push({x,y,size,color,alpha:strength*(.69+random()*.31),value:glyph()})
  }
}
let mouseX=-500,mouseY=-500
function paint(){
  const ratio=canvas.width/width
  ink.setTransform(ratio,0,0,ratio,0,0)
  ink.clearRect(0,0,width,height)
  ink.globalAlpha=1
  const light=ink.createRadialGradient(295,72,6,330,110,94)
  light.addColorStop(0,'#92e6ff39')
  light.addColorStop(.6,'#575ac122')
  light.addColorStop(.95,'#9e98ff29')
  light.addColorStop(1,'#a8dbff4c')
  ink.fillStyle=light
  ink.beginPath()
  ink.arc(330,110,93,0,Math.PI*2)
  ink.fill()
  ink.save()
  ink.translate(330,112)
  ink.rotate(-.236)
  ink.strokeStyle='#aad7ff59'
  ink.lineWidth=1.2
  ink.beginPath()
  ink.ellipse(0,0,181,35,0,-1.035,Math.PI+1.035)
  ink.stroke()
  ink.restore()
  for(const b of blocks){
    ink.fillStyle=b.color
    ink.globalAlpha=b.strength*.058
    ink.fill(b.path,'evenodd')
  }
  let font=0
  ink.textAlign='center'
  ink.textBaseline='middle'
  for(const c of cells){
    if(c.size!==font){font=c.size;ink.font='680 '+font+'px GeistMono, monospace'}
    const distance=(c.x-mouseX)**2+(c.y-mouseY)**2
    ink.globalAlpha=distance<3800?1:c.alpha
    ink.fillStyle=distance<1250?'#fff':c.color
    ink.fillText(c.value,c.x,c.y+.5)
  }
}
function fit(){
  const ratio=Math.max(2,Math.ceil(canvas.clientWidth/width*devicePixelRatio))
  canvas.width=width*ratio
  canvas.height=height*ratio
  paint()
}
await document.fonts.load('680 12px GeistMono').catch(()=>{})
fit()
window.addEventListener('resize',fit)
canvas.addEventListener('pointermove',e=>{
  if(reduce.matches)return
  mouseX=e.offsetX*width/canvas.clientWidth
  mouseY=e.offsetY*height/canvas.clientHeight
})
canvas.addEventListener('pointerleave',()=>{mouseX=mouseY=-500})
setInterval(()=>{
  if(document.hidden||reduce.matches)return
  for(let i=0;i<16;i++){
    const c=cells[Math.floor(random()*cells.length)]
    if((c.size===7.7&&c.value!=='#')||c.size===12.6)c.value=glyph()
  }
  paint()
},145)
