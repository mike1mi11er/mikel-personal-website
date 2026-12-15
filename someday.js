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
function render(){
 const {wishes}=model
 $('#add').hidden=!owner
 list.replaceChildren()
 $('#stars').replaceChildren()
 const count=wishes.filter(w=>w.done).length
 $('#count').textContent=count+' / '+wishes.length+' 已实现'
 const spots=[[58,32],[25,51],[79,59],[36,11],[12,82],[56,80],[90,17],[8,23],[36,71],[72,9],[70,43],[93,88]]
 wishes.forEach((wish,i)=>{
   const row=document.createElement('div'),check=document.createElement('input'),text=document.createElement(owner?'button':'span')
   row.className='wish'
   text.textContent=wish.text
   if(owner){text.title='编辑心愿';text.onclick=()=>edit(wish)}
   check.type='checkbox';check.checked=wish.done;check.disabled=!owner;check.setAttribute('aria-label',wish.text)
   check.onchange=async()=>{
     check.disabled=true
     try{await save({action:'check',id:wish.id,done:check.checked});if(check.checked)el('#stars').children[i]?.classList.add('celebrate')}
     catch(err){draw();message(err.message)}
   }
   row.append(check,text);list.append(row)
   if(i>=spots.length)return
   const [x,y]=spots[i],star=document.createElement('button')
   star.style.left=x+'%';star.style.top=y+'%'
   star.className='star'+(wish.done?' done':'')
   star.title=wish.text;star.setAttribute('aria-label',wish.text)
   star.onclick=()=>{list.scrollTop=row.offsetTop-list.clientHeight/2;if(!matchMedia("(prefers-reduced-motion: reduce)").matches)row.animate([{background:'#ffffff40'},{background:'transparent'}],1200)}
   $('#stars').append(star)
 })
}
loadCollection()

