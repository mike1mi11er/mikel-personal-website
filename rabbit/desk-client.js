(()=>{
const stage=document.querySelector('#stage'),canvas=document.createElement('canvas')
let worker,x,failed=false
function fallback(){
 if(failed)return
 failed=true;worker?.terminate();canvas.remove()
 for(const src of ['../pcb/three.min.js','fast-desk.js']){
 const s=document.createElement('script');s.async=false;s.src=src;document.body.append(s)
 }
}
try{
 const surface=canvas.transferControlToOffscreen()
 stage.append(canvas)
 worker=new Worker('desk-worker.js')
 worker.onerror=fallback
 worker.onmessage=e=>{if(e.data==='ready')document.documentElement.dataset.drawn='yes';else fallback()}
 const size=()=>Math.max(1,Math.round(stage.clientWidth*Math.min(devicePixelRatio,1.5)))
 worker.postMessage({canvas:surface,size:size(),paused:!!parent.frameElement?.dataset.preparing,mobile:parent.innerWidth<=780,reduced:matchMedia('(prefers-reduced-motion:reduce)').matches},[surface])
 addEventListener('desk-resume',()=>worker.postMessage({resume:true}))
 addEventListener('pagehide',()=>worker.terminate())
 new ResizeObserver(()=>worker.postMessage({size:size()})).observe(stage)
 canvas.style.cssText='touch-action:none;cursor:grab'
 canvas.onpointerdown=e=>{x=e.clientX;canvas.setPointerCapture(e.pointerId);worker.postMessage({drag:true,dx:0})}
 canvas.onpointermove=e=>{if(x!=null){worker.postMessage({drag:true,dx:e.clientX-x});x=e.clientX}}
 canvas.onlostpointercapture=()=>{x=null;worker.postMessage({drag:false,dx:0})}
}catch{fallback()}
})()
