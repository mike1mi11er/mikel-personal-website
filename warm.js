/* Warm only public local artwork, without opening any editor or loading entries. */
if(window===top&&!navigator.connection?.saveData){
 const groups={
  information:['information-night.jpg'],
  fragments:['age18/10-3.jpg','age18/8-12.jpg','age18/11-21.jpg','age18/8-11.jpg','age18/12-10.jpg'],
  experience:['chapters-house.png'],
  works:['assets/doc-projects/image10.png','assets/doc-projects/xiaohongshu-cover.png']
 }
 const cache=new Map()
 function warm(url){
  if(!cache.has(url)){
   const img=new Image()
   img.decoding='async';img.fetchPriority='low';img.src=url
   cache.set(url,img)
   return img.decode().catch(()=>{})
  }
 }
 const pending=Object.values(groups).flat()
 const schedule=fn=>'requestIdleCallback' in window?requestIdleCallback(fn):setTimeout(fn,120)
 async function work(){
  if(document.hidden||!pending.length)return
  await warm(pending.shift())
  schedule(work)
 }
 addEventListener('load',()=>schedule(work),{once:true})
 document.addEventListener('pointerover',e=>{
  const link=e.target.closest('.piece')
  if(link)groups[link.getAttribute('href').split('.')[0]]?.forEach(warm)
 })
}

if(window===top && !navigator.connection?.saveData && (navigator.deviceMemory||8)>=4){
 const prepare=async()=>{
  for(const name of ['information','diary','fragments','experience']){
   if(document.hidden)return
   const url=name+'.html'
   const key='mikel-painted-v3-'+name
   try{if(Date.now()-Number(sessionStorage.getItem(key))<900000)continue}catch{}
   const frame=document.createElement('iframe')
   frame.setAttribute('aria-hidden','true');frame.inert=true;frame.tabIndex=-1
   frame.style.cssText='position:fixed;inset:0;width:100%;height:100%;opacity:.006;pointer-events:none;border:none;z-index:2000'
   frame.name='mikel-warm'
   frame.src=url
   const ready=new Promise(resolve=>{frame.onload=resolve;setTimeout(resolve,1600)})
   document.body.append(frame)
   await ready
   await new Promise(resolve=>setTimeout(resolve,720))
   frame.remove()
   try{sessionStorage.setItem(key,Date.now())}catch{}
  }
 }
 addEventListener('load',()=>setTimeout(prepare,120),{once:true})
}

