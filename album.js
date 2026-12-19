(()=>{
const $=q=>document.querySelector(q),book=$('.info-content'),pages=[...document.querySelectorAll('.info-section')],tabs=[...document.querySelectorAll('.info-nav a')]
const element=(tag,cls,html='')=>{const e=document.createElement(tag);e.className=cls;e.innerHTML=html;return e}
const small=matchMedia('(max-width:800px)'),still=matchMedia('(prefers-reduced-motion: reduce)')
const spread=element('div','spread'),left=element('div','leaf left'),right=element('div','leaf right'),binding=element('div','binding','<i></i>'.repeat(8))
const bar=element('div','page-controls','<button aria-label="上一页">←</button><output aria-live="polite"></output><button aria-label="下一页">→</button>')
const [prev,num,next]=bar.children
const corner=element('button','corner');corner.setAttribute('aria-label','翻到下一页')
tabs.forEach(a=>{const t=a.textContent;a.textContent=t.slice(0,3);a.append(element('span','',t.slice(3)))});book.append(spread);spread.append(left,binding,right,corner);right.append(...pages,bar)
$('.info-header').append($('h1'))
const portrait=$('.info-portrait'),lead=$('.info-lead'),eyebrow=$('.info-eyebrow')
const zoom=element('dialog','zoom','<button aria-label="关闭">×</button><img alt="刘昱珂" src="information-night.jpg">')
document.body.append(zoom);zoom.onclick=()=>zoom.close()
const photo=element('button','instant');photo.setAttribute('aria-label','放大照片');photo.append(portrait,element('i','','Mikel'));photo.onclick=()=>zoom.showModal()
const patch=element('button','felt');patch.title='拖动贴纸 · 轻点翻页';patch.setAttribute('aria-label',patch.title);patch.append(ornament(0))
const front=element('div','front');front.append(eyebrow,photo,lead,patch)
const lab=element('div','lab','<a href="micro/index.html"><iframe title="微纳米气泡装置预览" loading="lazy" src="micro/preview.html" tabindex="-1"></iframe>微纳米气泡装置 ↗</a>')
const samples=element('div','samples')
const workImgs=['assets/doc-projects/image1.png','assets/projects/paris-christmas.png','assets/pcb/tree-front.png']
const workLinks=[...$('#selected').querySelectorAll('.entry-link')]
const stack=element('button','stack');stack.title='切换作品'
const reel=element('div','reel','<button aria-label="上一件">←</button><a></a><button aria-label="下一件">→</button>')
samples.append(stack,reel)
let chosen=0
function selectWork(i,scroll=true){
 chosen=(i+3)%3
 stack.replaceChildren()
 for(let j=2;j>=0;j--){
 const pic=element('img','');pic.src=workImgs[(chosen+j)%3];pic.alt='';pic.style.setProperty('--j',j);stack.append(pic)
 }
 const link=reel.children[1];link.href=workLinks[chosen].href;link.textContent=['UbooK','城市微缩系列','PCB 系列'][chosen]+' ↗'
 if(scroll&&!small.matches)$('#selected').scrollTo({top:workLinks[chosen].offsetTop-32,behavior:still.matches?'instant':'smooth'})
}
reel.firstChild.onclick=()=>selectWork(chosen-1)
reel.lastChild.onclick=stack.onclick=()=>selectWork(chosen+1)
selectWork(0,false)
const tools=element('div','tools')
const rows=[...$('#toolkit').querySelectorAll('tbody tr')]
rows.forEach((row,i)=>{
 const button=element('button','');button.textContent=row.cells[0].textContent
 button.onclick=()=>{
 rows.forEach(r=>r.classList.toggle('marked',r===row))
 row.scrollIntoView({behavior:still.matches?'instant':'smooth',block:'center'})
 };tools.append(button)
})
const piano=element('div','piano','<div class="keys"></div><p>点琴键，或按 A S D F G H J K</p>')
let audio
function play(i,semitone=[0,2,4,5,7,9,11,12][i]){
 if(!window.AudioContext)return
 audio??=new AudioContext();audio.resume()
 const t=audio.currentTime,f=261.63*2**(semitone/12)
 for(const [n,g] of [[1,.09],[2,.026],[3,.012]]){
 const wave=audio.createOscillator(),gain=audio.createGain();wave.frequency.value=f*n
 gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(g,t+.012);gain.gain.exponentialRampToValueAtTime(.0001,t+1.6/n)
 wave.connect(gain).connect(audio.destination);wave.start(t);wave.stop(t+1.7)
 }
 piano.firstChild.children[i].animate([{background:'#b6c9e4'},{background:'#fffaf0'}],300)
}
;[...'ASDFGHJK'].forEach((key,i)=>{const b=element('button','',key);b.onclick=()=>play(i);piano.firstChild.append(b)})
const media=[front,lab,samples,tools,piano]

;[1,2,4,5,6].forEach((position,i)=>{
 const sharp=element('button','sharp')
 sharp.style.left=(position*12.5)+'%'
 sharp.setAttribute('aria-label',['升 C','升 D','升 F','升 G','升 A'][i])
 sharp.onclick=()=>play(i+8,[1,3,6,8,10][i]);piano.firstChild.append(sharp)
})
const hint=element('span','hint')
$('.info-footer').append(hint)
let index=-1,busy=false,gesture=null
const fromHash=()=>Math.max(0,pages.findIndex(p=>'#'+p.id===location.hash))
function turn(i,record=true){
 if(i<0||i>=pages.length||busy||i===index)return
 const old=index,forward=i>old
 const fly=old>=0&&!still.matches&&!small.matches
 let sheet
 if(fly){
 busy=true
 sheet=element('div','turning '+(forward?'forward':'backward'))
 const face=element('div','face')
 if(forward){
 const copy=pages[old].cloneNode(true);copy.removeAttribute('id');face.append(copy)
 }else face.append(left.firstChild.cloneNode(true))
 sheet.inert=true;sheet.setAttribute('aria-hidden','true')
 sheet.append(face,element('div','reverse'));spread.append(sheet)
 if(forward)face.firstChild.scrollTop=pages[old].scrollTop
 }
 hint.textContent=(small.matches?'左右滑动翻页':'拖动页角或按 ← → 翻页')+(i===0?' · 拖动毛毡贴纸选页':'')
 index=i;left.replaceChildren(media[i])
 pages.forEach((p,j)=>{p.hidden=j!==i;tabs[j].setAttribute('aria-current',i===j?'page':'false')})
 pages[i].scrollTop=0
 prev.disabled=i===0;next.disabled=corner.hidden=i===4
 num.textContent='0'+(i+1)+'  /  05'
 if(record)history.pushState(null,'','#'+pages[i].id)
 if(fly){
 const motion=sheet.animate([{transform:'rotateY(0deg)'},{transform:'rotateY('+(forward?-180:180)+'deg)'}],{duration:590,easing:'cubic-bezier(.3,.04,.18,1)',fill:'forwards'})
 motion.finished.then(()=>{sheet.remove();busy=false;if(fromHash()!==index)turn(fromHash(),false)})
 }else if(old>=0&&!still.matches)spread.animate([{opacity:.3,transform:'translateX('+(forward?24:-24)+'px)'},{opacity:1,transform:'none'}],310)
 if(small.matches&&old>=0)window.scrollTo(0,0)
}
prev.onclick=()=>turn(index-1);next.onclick=()=>turn(index+1);corner.onclick=e=>{if(!moved||!e.detail)turn(index+1)}
tabs.forEach((a,i)=>a.onclick=e=>{e.preventDefault();turn(i)})
window.onhashchange=()=>turn(fromHash(),false)
window.onkeydown=e=>{
 if(zoom.open||e.metaKey||e.ctrlKey||e.altKey||e.repeat)return
 if(e.key==='ArrowLeft')turn(index-1)
 if(e.key==='ArrowRight')turn(index+1)
 const k=[...'asdfghjk'].indexOf(e.key.toLowerCase());if(index===4&&k>=0)play(k)
}
let moved=false
spread.onpointerdown=e=>{
 if(e.button||busy||e.target.closest('a,iframe,button:not(.felt):not(.corner)'))return
 const sticker=patch.contains(e.target)
 if(!sticker&&e.pointerType==='mouse'&&e.target.closest('p,td,li,blockquote'))return
 moved=false;gesture={x:e.clientX,y:e.clientY,sticker,el:e.target.closest('button')||spread,id:e.pointerId}
 gesture.el.setPointerCapture(e.pointerId)
}
spread.onpointermove=e=>{
 if(!gesture||e.pointerId!==gesture.id)return
 const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y
 if(Math.hypot(dx,dy)>6)moved=true
 if(gesture.sticker){
 patch.style.transform='translate('+dx+'px,'+dy+'px) rotate('+Math.max(-28,Math.min(28,dx/3))+'deg)'
 }else if(dx<0&&index<4)corner.style.setProperty('--fold',Math.min(135,48-dx*.42)+'px')
}
function drop(e){
 if(!gesture||gesture.id!==e.pointerId)return
 const {x,y,sticker}=gesture;gesture=null
 patch.style.transform='';corner.style.removeProperty('--fold')
 if(e.type==='pointercancel')return
 const dx=e.clientX-x
 if(sticker&&moved){
 const target=tabs.findIndex(a=>{const r=a.getBoundingClientRect();return e.clientX>=r.left-10&&e.clientX<=r.right+10&&e.clientY>=r.top&&e.clientY<=r.bottom})
 if(target>=0)turn(target)
 else if(Math.abs(dx)>70)turn(1)
 }else if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(e.clientY-y))turn(index+(dx<0?1:-1))
}
spread.onpointerup=spread.onpointercancel=drop
patch.onclick=e=>{if(!moved||!e.detail)turn(1)}
$('.info-top').onclick=e=>{e.preventDefault();pages[index].scrollTop=0;window.scrollTo(0,0)}
turn(fromHash(),false)
book.classList.add('ready')
})()

