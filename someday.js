const list=$('#wishes')
function edit(wish){
 editor(wish?'编辑心愿':'写下心愿',[['text','总有一天，我想……','textarea',wish?.text,120]],async values=>{
  await save({action:'wish',id:wish?.id,text:values.text})
  if(!wish)list.scrollTop=list.scrollHeight
 })
 if(wish){
   const del=document.createElement('button')
   del.type='button';del.textContent='删除心愿'
   del.onclick=async()=>{
     if(!confirm('确定删除这条心愿？'))return
     try{await save({action:'removeWish',id:wish.id});box.close()}catch(err){hint.textContent=err.message}
   }
   form.append(del)
 }
}
$('#add').onclick=()=>edit()
let rendered,selectedWish
function render(){
 const version=JSON.stringify([owner,model.wishes])
 if(version===rendered)return
 rendered=version
 $('#hint').textContent='点亮一颗星，看看它藏着的心愿。'
 const {wishes}=model
 $('#add').hidden=!owner
 list.replaceChildren();$('#hint').hidden=!wishes.length
 $('#stars').replaceChildren()
 const count=wishes.filter(w=>w.done).length
 $('#count').textContent=count+' / '+wishes.length+' 已实现'
 const spots=[[36,13],[81,34],[16,58],[50,70],[91,83],[64,46],[6,86],[31,40],[35,90],[68,93],[5,35],[55,28]]
 wishes.forEach((wish,i)=>{
   const row=document.createElement('div'),check=document.createElement('input'),text=document.createElement(owner?'button':'span')
   row.className='wish'
   row.dataset.index=String(i+1).padStart(2,'0')
   text.textContent=wish.text
   if(owner){text.title='编辑心愿';text.onclick=()=>edit(wish)}
   check.type='checkbox';check.checked=wish.done;check.disabled=!owner;check.setAttribute('aria-label',wish.text)
   check.onchange=async()=>{
     check.disabled=true
     try{await save({action:'check',id:wish.id,done:check.checked});if(check.checked)$('#stars').children[i]?.classList.add('celebrate')}
     catch(err){draw();message(err.message)}
   }
   row.append(check,text);list.append(row)
   
   const [x,y]=spots[i]||[10+80*((i*.618)%1),10+80*((i*.379)%1)],star=document.createElement('button')
   star.style.left=x+'%';star.style.top=y+'%'
   star.className='star'+(wish.done?' done':'')
   star.style.setProperty('--tilt',(i*29%48-24)+'deg')
   star.style.setProperty('--delay',(-i*.85)+'s')
   const select=()=>{selectedWish=wish.text;
     document.querySelectorAll('.wish.active,.star.active').forEach(a=>a.classList.remove('active'))
     star.classList.add('active');row.classList.add('active')
     $('#hint').textContent=wish.text
   }
   row.onpointerenter=select
   row.onclick=select
   star.onfocus=select
   star.title=wish.text;star.setAttribute('aria-label',wish.text)
   star.onclick=()=>{select();if(row.getBoundingClientRect().bottom>innerHeight)row.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}
   $('#stars').append(star);if(selectedWish===wish.text)select()
 })
}
draw();loadCollection()

