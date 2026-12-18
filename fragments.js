const reel=$('.reel'),story=$('#story'),viewer=$('#viewer')
let current=2,startX,swiped=false,shots=[]
function render(){
 const photos=model.photos
 $('#upload').hidden=!owner
 $('#edit').hidden=!owner||!photos.length
 $('main nav').hidden=$('#zoom').hidden=$('#number').hidden=!photos.length
 if(!photos.length){
   current=0
   $('#tip').textContent='还没有照片'
   viewer.close()
   viewer.querySelector('img').removeAttribute('src')
 }
 reel.replaceChildren()
 shots=photos.map((photo,i)=>{
  const button=document.createElement('button')
  button.className='shot'
  button.innerHTML='<span class="flip"><img><span class="paper"><i>✳</i><span></span><em>Mikel</em></span></span>'
  const img=button.querySelector('img')
  img.alt=photo.title
  if(photo.src)img.src=photo.src
  else if(photo.id != null){
    const canvas=document.createElement('canvas')
    canvas.setAttribute('role','img')
    canvas.setAttribute('aria-label',photo.title)
    img.replaceWith(canvas)
    const load=async()=>{
      button.loadPhoto=null
      button.setAttribute('aria-busy','true')
      try{
        const {image}=await request({action:'image',id:photo.id})
        const bytes=Uint8Array.from(atob(image.split(',')[1]),c=>c.charCodeAt(0))
        const bitmap=await createImageBitmap(new Blob([bytes],{type:'image/jpeg'}))
        canvas.width=bitmap.width
        canvas.height=bitmap.height
        canvas.getContext('2d').drawImage(bitmap,0,0)
        bitmap.close()
        canvas.dataset.loaded='true'
        button.removeAttribute('data-retry')
      }catch{
        button.dataset.retry='加载失败，点击重试'
        button.loadPhoto=load
      }finally{button.removeAttribute('aria-busy')}
    }
    button.loadPhoto=load
  }
  button.querySelector('.paper span').textContent=photo.note
  button.onclick=()=>{
   if(swiped)return
   if(button.dataset.retry)return button.loadPhoto?.()
   if(i!==current)return select(i)
   button.classList.toggle('turned')
   button.setAttribute('aria-pressed',button.classList.contains('turned'))
   $('#tip').textContent=button.classList.contains('turned')?'轻点翻回正面':'轻点照片，翻看留言'
  }
  reel.append(button)
  return button
 })
 select(Math.min(current,shots.length-1))
}
function select(i){
 resetTilt()
 const n=shots.length
 if(!n)return
 current=(i+n)%n
 shots.forEach((shot,index)=>{
   const offset=(index-current+n+Math.floor(n/2))%n-Math.floor(n/2)
   shot.dataset.pos=offset
   shot.hidden=Math.abs(offset)>2
   if(!shot.hidden)shot.loadPhoto?.()
   shot.tabIndex=offset===0?0:-1
   shot.classList.remove('turned')
   shot.setAttribute('aria-pressed','false')
 })
 const photo=model.photos[current]
 if(photo.link)story.href=photo.link
 else story.removeAttribute('href')
 story.querySelector('small').textContent=photo.date
 story.querySelector('span').textContent=photo.title+(photo.link?' ↗':'')
 $('#tip').textContent='轻点照片，翻看留言'
 $('#number').textContent=String(current+1).padStart(2,'0')+'   /   '+String(n).padStart(2,'0')
}
$('#zoom').onclick=()=>{
 const photo=model.photos[current]
 const canvas=shots[current].querySelector('canvas')
 const large=viewer.querySelector('canvas')
 const img=viewer.querySelector('img')
 if(canvas&&!canvas.dataset.loaded){
   shots[current].loadPhoto?.()
   return message('正在加载照片…')
 }
 img.hidden=!!canvas
 large.hidden=!canvas
 if(canvas){
   large.width=canvas.width
   large.height=canvas.height
   large.getContext('2d').drawImage(canvas,0,0)
   large.setAttribute('aria-label',photo.title)
 }else{
   img.src=photo.src
   img.alt=photo.title
 }
 viewer.showModal()
}
viewer.onclick=()=>viewer.close()
$('#prev').onclick=()=>select(current-1)
$('#next').onclick=()=>select(current+1)
document.addEventListener('keydown',e=>{
 if(!shots.length||viewer.open||box.open)return
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
   select(current+(e.key==='ArrowRight'?1:-1))
   if(reel.contains(document.activeElement))shots[current].focus({preventScroll:true})
 }
})
reel.onpointerdown=e=>{startX=e.clientX;swiped=false}
reel.ondragstart=e=>e.preventDefault()
reel.onpointerup=e=>{
 if(startX==null)return
 const dx=e.clientX-startX
 startX=null
 if(Math.abs(dx)>35){swiped=true;select(current-Math.sign(dx));setTimeout(()=>swiped=false,300)}
}
reel.onpointercancel=()=>startX=null
async function encode(file){
 if(!file||!file.size||file.size>25000000)throw Error('请选择 25 MB 以内的照片')
 const source=await createImageBitmap(file)
 const ratio=Math.min(1,1800/Math.max(source.width,source.height))
 const canvas=document.createElement('canvas')
 canvas.width=Math.round(source.width*ratio);canvas.height=Math.round(source.height*ratio)
 const context=canvas.getContext('2d')
 context.fillStyle='#fff';context.fillRect(0,0,canvas.width,canvas.height)
 context.drawImage(source,0,0,canvas.width,canvas.height);source.close()
 for(const quality of [.89,.8,.68,.55,.4]){
   const image=canvas.toDataURL('image/jpeg',quality)
   if(image.length<920000)return image
 }
 throw Error('照片过大，请缩小后重新上传')
}
function dropArea(){
 const input=form.elements.file
 const area=document.createElement('label')
 area.className='drop-area'
 area.innerHTML='<svg width="28" height="28" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 16V3m-5 5 5-5 5 5M3 14v5q0 2 2 2h14q2 0 2-2v-5"/></svg><img hidden alt="待上传照片"><span>拖入照片，或点击选择</span><small>JPG · PNG · WebP　最多 25 MB</small>'
 input.before(area)
 area.append(input)
 const preview=area.querySelector('img')
 function clear(){
   if(preview.src)URL.revokeObjectURL(preview.src)
   preview.removeAttribute('src')
   preview.hidden=true
   area.querySelector('svg').removeAttribute('hidden')
   area.querySelector('span').textContent='拖入照片，或点击选择'
 }
 function reject(reason){clear();input.value='';hint.textContent=reason}
 preview.onerror=()=>reject('无法读取这张照片，请重新选择')
 input.onchange=()=>{
   clear()
   const file=input.files[0]
   if(!file)return
   if(input.files.length!==1)return reject('一次请拖入一张照片')
   if(!input.accept.split(',').includes(file.type))return reject('请选择 JPG、PNG 或 WebP 照片')
   if(!file.size||file.size>25000000)return reject('请选择 25 MB 以内的照片')
   hint.textContent=''
   preview.src=URL.createObjectURL(file)
   preview.hidden=false
   area.querySelector('svg').setAttribute('hidden','')
   area.querySelector('span').textContent='拖入或点击更换照片'
 }
 box.addEventListener('close',clear,{once:true})
}
function dragState(active){
 document.body.classList.toggle('photo-drag',active&&!box.open&&!viewer.open)
 box.classList.toggle('photo-drag',active&&box.open&&!!form.elements.file)
}
window.addEventListener('dragover',e=>{
 if(!e.dataTransfer.types.includes('Files'))return
 e.preventDefault()
 const allowed=owner&&!viewer.open&&(!box.open||!!form.elements.file)&&!tools.lastElementChild.disabled
 e.dataTransfer.dropEffect=allowed?'copy':'none'
 dragState(allowed)
})
window.addEventListener('dragleave',e=>{if(!e.relatedTarget)dragState(false)})
window.addEventListener('drop',e=>{
 dragState(false)
 if(!e.dataTransfer.types.includes('Files'))return
 e.preventDefault()
 if(!owner||viewer.open||tools.lastElementChild.disabled)return
 if(!box.open)photoForm()
 const input=form.elements.file
 if(!input)return
 input.files=e.dataTransfer.files
 input.dispatchEvent(new Event('change'))
})
function photoForm(photo){
 const fields=[['title','照片标题','text',photo?.title,50],['date','日期','text',photo?.date||new Date().toLocaleDateString('sv-SE'),10],['note','写给这张照片的留言','textarea',photo?.note,500]]
 if(!photo)fields.unshift(['file','选择照片','file'])
 editor(photo?'编辑照片留言':'上传照片',fields,async values=>{
   const image=photo?undefined:await encode(values.file)
   await save({action:'photo',id:photo?.id,image,title:values.title,date:values.date,note:values.note})
   if(!photo)select(0)
 },'公开保存')
 if(!photo)return dropArea()
 const remove=document.createElement('button')
 remove.id='remove-photo'
 remove.type='button'
 remove.textContent='删除照片'
 remove.onclick=async()=>{
   const submit=tools.lastElementChild
   if(submit.disabled)return
   const detail=photo.link?'Chapters 中的原图会保留。':'删除后无法恢复。'
   if(!confirm('确定从 Fragments 删除《'+photo.title+'》和背面留言吗？\n'+detail))return
   remove.disabled=submit.disabled=true
   try{
     await save({action:'removePhoto',id:photo.id})
     viewer.querySelector('img').removeAttribute('src')
     box.close()
     message('照片已删除')
   }catch(err){hint.textContent=err.message}
   finally{remove.disabled=submit.disabled=false}
 }
 form.append(remove)
}
$('#upload').onclick=()=>photoForm()
$('#edit').onclick=()=>photoForm(model.photos[current])
loadCollection()
const tilt=matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)')
reel.addEventListener('pointermove',event=>{
 if(!tilt.matches||event.pointerType!=='mouse')return
 const shot=shots[current]
 if(!shot)return
 const box=shot.getBoundingClientRect()
 const x=(event.clientX-box.left)/box.width-.5
 const y=(event.clientY-box.top)/box.height-.5
 if(Math.abs(x)>.5||Math.abs(y)>.5)return resetTilt()
 shot.style.setProperty('--rx',(-y*8)+'deg')
 shot.style.setProperty('--ry',(x*10)+'deg')
})
function resetTilt(){
 const shot=shots[current]
 shot?.style.removeProperty('--rx')
 shot?.style.removeProperty('--ry')
}
reel.addEventListener('pointerleave',resetTilt)


function scatterStars(){
 const layer=document.querySelector('.starlight')
 let seed=2103
 const random=()=> (seed=seed*16807%2147483647)/2147483647
 const count=Math.min(155,Math.ceil(innerWidth*innerHeight/7000))
 for(let i=0;i<count;i++){
   const x=random()*100,y=random()*100
   if(x>23&&x<77&&(y<30||y>78))continue
   const star=document.createElement('i')
   const spark=i%9===0
   if(spark)star.className='spark'
   star.style.left=x+'%'
   star.style.top=y+'%'
   star.style.setProperty('--size',(spark?7+random()*7:1+random()*1.6)+'px')
   const period=4.2+random()*6.8
   star.style.setProperty('--period',period+'s')
   star.style.setProperty('--delay',(-random()*period)+'s')
   star.style.setProperty('--peak',.75+((i*37)%23)/100)
   star.style.setProperty('--flare',(spark?1.22:1.42)+((i*13)%39)/100)
   layer.append(star)
 }
}
scatterStars()

