(() => {
 const stage=document.querySelector('#stage'), light=document.querySelector('#glow')
 const xy=(x,y)=>x/16.72+'% '+y/9.41+'%'
 function layer(name,parent=stage,outline,x,y){
  const el=document.createElement('div')
  el.className='part '+name
  if(outline)el.style.clipPath='polygon('+outline.split(' ').map(pair=>xy(...pair.split(','))).join(',')+')'
  if(x)el.style.transformOrigin=xy(x,y)
  parent.insertBefore(el,parent===stage?light:null)
  return el
 }
 // Keep the silhouette, plant and window on the stationary base plate.
 layer('body')
 const head=layer('head')
 layer('gaze',head)
 head.append(document.querySelector('#eyes'))
 layer('ear')
 layer('shine',head)

 const room=new Image()
 room.onload=()=>{
  // Only clear pixels under the actual origami, never a rectangular patch of scenery.
  const fill=layer('fill')
  fill.style.backgroundImage='url(under-wing.webp)'

  const neck=layer('neck',stage,'755,635 728,519 748,484 795,473 840,536 772,500 755,522 823,642 793,672',790,643)
  layer('bill',neck,'729,522 747,483 796,473 841,537 772,500 755,525 749,543',746,518)
  layer('rear',stage,'626,536 720,580 775,645 724,685 672,641',752,657)
  layer('wing',stage,'561,552 712,613 773,639 750,703 638,714',640,713)
  layer('breast',stage,'639,714 678,666 706,641 745,643 758,628 792,650 821,638 799,706 770,719')
  document.querySelector('#swan').addEventListener('pointerenter',()=>{
   if(stage.closest('.still')||head.getAnimations().some(a=>a.id==='hello'))return
   const options={id:'hello',duration:1100,easing:'ease-in-out'}
   head.animate([{rotate:'0deg'},{rotate:'-.55deg'},{rotate:'0deg'}],options)
   neck.animate([{rotate:'0deg'},{rotate:'3deg'},{rotate:'0deg'}],options)
  })
 }
 room.src='under-wing.webp'
})()


