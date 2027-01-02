import {sizes} from './sizes.js'

const root=new URL('.',import.meta.url)

async function bytes(file, range, signal){
  const headers=range?{Range:'bytes='+range[0]+'-'+(range[1]-1)}:{}
  const reply=await fetch(new URL(file,root),{headers,signal})
  if(!reply.ok)throw Error('Resource unavailable')
  if(reply.status===206 && range){
    const expected='bytes '+range[0]+'-'+(range[1]-1)+'/'
    if(!reply.headers.get('content-range')?.startsWith(expected))throw Error('Bad range')
  }
  return new Uint8Array(await reply.arrayBuffer())
}

async function start(){
  const [binary,base]=await Promise.all([bytes('core.wasm'),bytes('base.bin')])
  const {instance}=await WebAssembly.instantiate(binary)
  const core=instance.exports
  core._initialize()
  if(base.length!==26900)throw Error('Bad data')
  new Uint8Array(core.memory.buffer,core.common(),base.length).set(base)
  return core
}

let ready,active=-1
const cache=new Map()

export async function generate({subject,seed}, signal){
  const [header,total]=sizes[subject]
  const file=String(subject).padStart(2,'0')+'.bin'
  const entry=cache.get(subject)??new Map()
  cache.delete(subject)
  cache.set(subject,entry)
  if(cache.size>6)cache.delete(cache.keys().next().value)

  const load=async(index,start,end)=>{
    if(entry.has(index))return entry.get(index)
    const data=await bytes(file,[start,end],signal)
    if(data.length===total){
      entry.clear()
      entry.set(-1,data)
    }else if(data.length===end-start)entry.set(index,data)
    else throw Error('Unexpected size')
    return data
  }
  ready??=start().catch(error=>{ready=undefined;throw error})
  const [core,first]=await Promise.all([ready,load(-1,0,header)])
  if(signal?.aborted)throw Error('Cancelled')
  const memory=()=>new Uint8Array(core.memory.buffer)
  const copy=(data,offset=0)=>memory().set(data,core.input()+offset)
  let ms=0
  if(active!==subject){
    const t=performance.now()
    active=-1
    copy(first)
    if(!core.open(subject,total,header))throw Error('Invalid data')
    active=subject
    if(first.length===total)core.supply(-1)
    ms+=performance.now()-t
  }
  for(let pass=0;pass<3;pass++){
    const t=performance.now()
    const index=core.render(seed)
    ms+=performance.now()-t
    if(index===-1){
      const begin=core.output()
      const focus=new Float32Array(core.memory.buffer,core.focus(),256*256)
      return {rgb:memory().slice(begin,begin+261120),focus,ms,trace:()=>{
        const first=core.trace()
        return memory().slice(first,first+153600)
      }}
    }
    if(index<0||index>=176)throw Error('Invalid index')
    const offset=core.offset(index)
    const data=await load(index,offset,core.offset(index+1))
    if(signal?.aborted)throw Error('Cancelled')
    if(data.length===total){
      copy(data)
      core.supply(-1)
    }else{
      copy(data,offset)
      core.supply(index)
    }
  }
  throw Error('Incomplete result')
}
