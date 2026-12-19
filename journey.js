(()=>{
if(top!==self)return
const warm=new Set()
 document.addEventListener('pointerover',e=>{
 const link=e.target.closest('a[href]')
 if(!link||link.origin!==location.origin||link.pathname===location.pathname||!link.pathname.endsWith('.html')||warm.has(link.href))return
 warm.add(link.href)
 const hint=document.createElement('link');hint.rel='prefetch';hint.href=link.href;hint.as='document';document.head.append(hint)
 })
 const q=(s,p=document)=>p.querySelector(s),all=(s,p=document)=>[...p.querySelectorAll(s)],page=document.body.dataset.page||'',reduce=matchMedia('(prefers-reduced-motion:reduce)').matches
function make(tag,cls,html=''){const n=document.createElement(tag);n.className=cls;n.innerHTML=html;return n}
if(page==='someday'){
 const wrap=make('section','flight','<button class="plane" aria-label="放飞纸飞机"></button><p aria-live="polite"></p><button id="dispatch">放飞心愿 ↗</button>')
 q('main').append(wrap)
 const plane=q('.plane'),dots=q('#stars'),caption=q('p',wrap)
 plane.append(ornament(4));caption.after(dots)
 let chosen=0
 function pick(i){
 const rows=all('.wish')
 if(!rows.length){caption.textContent='';return}
 chosen=i%rows.length
 rows.forEach((row,j)=>row.classList.toggle('picked',j===chosen))
 all('.star').forEach((star,j)=>star.classList.toggle('chosen',j===chosen))
 caption.textContent=rows[chosen].textContent
 }
 function set(){
 all('.wish').forEach((r,i)=>r.onclick=e=>{if(!e.target.closest('button,input')){pick(i);if(innerWidth<761)wrap.scrollIntoView({behavior:reduce?'instant':'smooth'})}})
 all('.star').forEach((el,i)=>el.onclick=()=>pick(i));pick(chosen)
 }
 new MutationObserver(set).observe(q('#wishes'),{childList:true});set()
 let busy=false
 plane.onclick=q('#dispatch').onclick=async()=>{
 if(busy)return
 busy=true
 if(!reduce)await q('canvas',plane).animate([{transform:'none'},{transform:'translate(14vw,-10vh) rotate(-12deg)',opacity:1,offset:.32},{transform:'translate(55vw,-48vh) scale(.3)',opacity:0,offset:.5},{transform:'translate(-55vw,15vh) scale(.55)',opacity:0,offset:.51},{transform:'none',opacity:1}],{duration:1300,easing:'ease-in-out'}).finished
 pick(chosen+1);busy=false
 }
}
if(page==='fragments'){
 const reel=q('.reel'),film=make('div','film')
 film.setAttribute('aria-label','照片底片');q('.extras').after(film)
 function update(){
 const shots=all('.shot')
 if(film.firstShot!==shots[0]||film.children.length!==shots.length){
 film.firstShot=shots[0];film.replaceChildren()
 shots.forEach((shot,i)=>{
 const b=make('button',''),photo=q('img',shot)
 b.setAttribute('aria-label','第 '+(i+1)+' 张')
 if(photo)b.append(photo.cloneNode());else b.textContent=i+1
 b.onclick=()=>select(i);film.append(b)
 })
 }
 shots.forEach((s,i)=>film.children[i].setAttribute('aria-pressed',s.dataset.pos==='0'))
 }
 new MutationObserver(update).observe(reel,{childList:true,subtree:true,attributes:true,attributeFilter:['data-pos']});update()
}
if(page.startsWith('age-')){
 const dates=make('nav','dates')
 q('h1').append(dates)
 const sections=all('article section')
 sections.forEach(s=>{const a=make('a','');a.href='#'+s.id;a.textContent=q('em',s)?.textContent||s.id;dates.append(a)})
 const track=()=>{let i=sections.findLastIndex(s=>s.getBoundingClientRect().top<innerHeight*.42);all('a',dates).forEach((a,j)=>a.classList.toggle('active',j===Math.max(0,i)))}
 addEventListener('scroll',track,{passive:true});track()
}
const images=all('article figure img')
if(images.length){
 const modal=make('dialog','viewer-full','<img alt=""><div><button aria-label="上一张">←</button><output></output><button aria-label="下一张">→</button><button aria-label="关闭">×</button></div>')
 document.body.append(modal)
 let index=0
 function show(i){index=(i+images.length)%images.length;const img=images[index];q('img',modal).src=img.src;q('img',modal).alt=img.alt;q('output',modal).textContent=(index+1)+' / '+images.length}
 images.forEach((img,i)=>{img.tabIndex=0;img.role='button';img.onclick=()=>{show(i);modal.showModal()};img.onkeydown=e=>{if(e.key==='Enter')img.click()}})
 const [back,forward,close]=all('button',modal);back.onclick=()=>show(index-1);forward.onclick=()=>show(index+1);close.onclick=()=>modal.close()
 modal.onkeydown=e=>{if(e.key==='ArrowLeft')back.click();if(e.key==='ArrowRight')forward.click()}
 modal.onclick=e=>{if(e.target===modal)modal.close()}
}
if(q('.shell .stage,.shell .mini-stage')&&q('.shell .copy')){
 const toggle=make('button','focus-view','放大查看 ↗')
 q('.shell .copy').append(toggle)
 toggle.onclick=()=>{const open=document.body.classList.toggle('examining');toggle.textContent=open?'退出放大 ×':'放大查看 ↗';dispatchEvent(new Event('resize'))}
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('examining'))toggle.click()})
}
if(page==='works'){
 const grid=q('#works-grid')
 new MutationObserver(()=>{if(!reduce)all('.print',grid).forEach((p,i)=>p.animate([{opacity:0,transform:'translateY(-15px) rotate(-4deg)'},{opacity:1,transform:'none'}],{duration:390,delay:i*55,fill:'backwards',easing:'ease-out'}))}).observe(grid,{childList:true})
}
})()

