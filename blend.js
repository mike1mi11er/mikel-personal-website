/* Advance the blend on frames that can be presented. A slow first paint
   should not consume a large fraction of the crossfade. */
addEventListener('pagereveal',event=>{
 const transition=event.viewTransition
 if(!transition||matchMedia('(prefers-reduced-motion:reduce)').matches)return
 const root=document.documentElement
 root.classList.add('in-flight')
 let done=false
 function finish(){done=true;root.classList.remove('in-flight')}
 transition.finished.then(finish,finish)
 transition.ready.then(()=>{
  const blend=document.getAnimations().find(a=>a.animationName==='cross')
  if(!blend||done)return
  const duration=Number(blend.effect.getTiming().duration)
  if(!(duration>0))return
  blend.pause()
  blend.currentTime=0
  let progress=0,previous=performance.now()
  const deadline=previous+1800
  function tick(now){
   if(done)return
   progress+=Math.min(28,Math.max(0,now-previous))
   previous=now
   if(progress>=duration||now>deadline||document.hidden){blend.finish();return}
   blend.currentTime=progress
   requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
  setTimeout(()=>{if(!done)blend.finish()},1900)
 },finish)
})
