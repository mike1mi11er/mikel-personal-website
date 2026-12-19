const gallery=document.querySelector('#works-grid'),menu=document.querySelector('#works-menu')
const swan=ornament(1)
document.querySelector('.swan').append(swan)
const about=document.querySelector('#about'),note=document.querySelector('aside')
about.onclick=()=>{note.hidden=!note.hidden;about.setAttribute('aria-expanded',!note.hidden)}
const categories=siteConfig.workCategories
function showCategory(id){
 const cat=categories.find(c=>c.id===id)||categories[0]
 const visible=siteConfig.works.filter(w=>w.category===cat.id)
 menu.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.id===cat.id))
 document.querySelector('#category-description').textContent=cat.description
 gallery.replaceChildren()
 gallery.dataset.count=visible.length
 visible.forEach((w,i)=>{
 const a=document.createElement('a')
 a.className='exhibit';a.href=w.url;a.style.setProperty('--i',i)
 const picture=document.createElement('div');picture.className='print'
 let frame=w.preview||w.embed
 if(w.category==='pcb')frame='turntable.html?preview='+w.title
 if(w.url==='rabbit/design.html')frame='turntable.html?preview=rabbit'
 if(w.category==='miniature')frame='assets/projects/'+(w.url.endsWith('paris')?'paris-christmas':'tianjin')+'.html?turntable=1'

 const art=document.createElement(frame?'iframe':'img')
 art.src=frame||w.image
 if(frame){
  art.title=w.title+' · 3D';art.tabIndex=-1
  picture.classList.add('live')
  a.draggable=false
  let drag=null,block=0
  picture.onpointerdown=e=>{
   if(e.button!==0)return
   drag={id:e.pointerId,x:e.clientX,y:e.clientY,active:false}
   picture.setPointerCapture(e.pointerId)
  }
  picture.onpointermove=e=>{
   if(!drag||drag.id!==e.pointerId)return
   const dx=e.clientX-drag.x,dy=e.clientY-drag.y
   if(!drag.active&&Math.hypot(dx,dy)<6)return
   drag.active=true
   art.contentWindow?.rotatePreview?.(dx*5/picture.clientWidth,dy*2/picture.clientHeight)
   drag.x=e.clientX;drag.y=e.clientY
   block=performance.now()+360
  }
  picture.onpointerup=picture.onpointercancel=()=>{if(drag?.active)block=performance.now()+360;drag=null}
  a.onclick=e=>{if(e.detail&&performance.now()<block)e.preventDefault()}
  picture.title='左右拖动旋转，点击查看详情'
 }else art.alt=w.title
 if(w.type==='portrait')art.style.objectFit='contain'
 const title=document.createElement('strong'),caption=document.createElement('span')
 title.textContent=w.title;caption.textContent=w.description
 picture.append(art);a.append(picture,title,caption);gallery.append(a)
 })
 if(!visible.length)gallery.innerHTML='<p>Something is taking shape.<br>Works coming soon. Thanks for stopping by.</p>'
}
for(const c of categories){
 const b=document.createElement('button');b.dataset.id=c.id;b.textContent=c.label
 b.onclick=()=>{history.replaceState(null,'','?category='+c.id);showCategory(c.id)}
 menu.append(b)
}
showCategory(new URLSearchParams(location.search).get('category'))
