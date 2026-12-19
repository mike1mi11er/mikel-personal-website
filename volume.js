(()=>{
const get=s=>document.querySelector(s),volume=get('.volume'),cover=get('.cover'),lid=get('.lid'),controls=get('#controls'),space=get('.space')
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
const narrow=matchMedia('(max-width:740px)')
function fit(){const title=get('.dedication');if(narrow.matches)get('.writing').before(title);else get('.left-page .folio').before(title)}
narrow.addEventListener('change',fit);fit()
let opened=false
function open(value){
 opened=value;document.body.classList.toggle('reading',opened)
 cover.inert=opened;get('.left-page').inert=get('#entries').inert=!opened
 controls.hidden=!opened;get('#open-book').hidden=opened
 volume.style.removeProperty('--x');volume.style.removeProperty('--y')
 if(opened)get('#close-book').focus({preventScroll:true});else cover.focus({preventScroll:true})
}
get('#open-book').onclick=cover.onclick=()=>open(true)
get('#close-book').onclick=()=>open(false)
for(let i=1;i<7;i++){
 const edge=document.createElement('i');edge.className='binding-edge';edge.style.transform='translateZ('+i+'px)';lid.prepend(edge)
}
space.onpointermove=e=>{
 if(opened||reduced.matches||e.pointerType==='touch')return
 const r=space.getBoundingClientRect()
 volume.style.setProperty('--x',(13-10*((e.clientY-r.top)/r.height-.5))+'deg')
 volume.style.setProperty('--y',(-24+24*((e.clientX-r.left)/r.width-.5))+'deg')
}
space.onpointerleave=()=>{volume.style.removeProperty('--x');volume.style.removeProperty('--y')}
function pageChange(direction){
 get('.writing').scrollTop=0
 if(reduced.matches)return
 const sheet=document.createElement('div');sheet.className='turn-sheet'
 get('#entries').append(sheet)
 sheet.animate([{transform:'rotateY('+ (direction===1?0:-179)+'deg)'},{transform:'rotateY('+(direction===1?-179:0)+'deg)'}],{duration:640,easing:'cubic-bezier(.3,.1,.17,1)'}).finished.then(()=>sheet.remove())
}
for(const [id,sign] of [['previous',-1],['next',1]])get('#'+id).addEventListener('click',()=>pageChange(sign))
document.addEventListener('keydown',e=>{
 if(get('dialog').open||!opened)return
 if(e.key==='Escape')open(false)
 if(e.key==='ArrowLeft')get('#previous').click()
 if(e.key==='ArrowRight')get('#next').click()
})
let x
space.addEventListener('touchstart',e=>x=e.touches[0].clientX,{passive:true})
space.addEventListener('touchend',e=>{
 const d=e.changedTouches[0].clientX-x
 if(d<-65){if(opened)get('#next').click();else open(true)}
 if(d>65&&opened){if(get('#previous').disabled)open(false);else get('#previous').click()}
},{passive:true})
if(location.hash==='#entries')open(true)
})()
