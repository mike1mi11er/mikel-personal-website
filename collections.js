const $=s=>document.querySelector(s)
let model=initialCollection(),owner=false,connected=false
const keyName='mikel.collections.owner'
const admin=document.createElement('button')
const manage=document.createElement('div')
manage.className='manage'
const brand=$('header a:last-child')
$('header').append(manage)
manage.append(admin,brand)
const box=document.createElement('dialog')
box.className='editor'
box.innerHTML='<h2></h2><form><div class="tools"><button type="button">取消</button><button type="submit">保存</button></div><small role="alert"></small></form>'
const statusBar=document.createElement('div')
statusBar.id='status';statusBar.setAttribute('role','status')
document.body.append(box,statusBar)
const form=box.querySelector('form'),tools=form.querySelector('.tools'),hint=form.querySelector('small')
tools.firstElementChild.onclick=()=>box.close()
box.onclose=()=>form.reset()
function message(s){statusBar.textContent=s;setTimeout(()=>statusBar.textContent='',4000)}
const cloud=location.hostname==='mikelhub.rth1.xyz'
const endpoint='https://ubook-d4gh9iup82fa06eae-1522777626.ap-shanghai.app.tcloudbase.com/mikel-collections'
async function request(body){
 if(cloud){
   const token=sessionStorage.getItem(keyName)
   const res=await fetch(endpoint,{method:'POST',body:JSON.stringify({...body,token}),cache:'no-store'})
   if(!res.ok){
     if(res.status===401){sessionStorage.removeItem(keyName);owner=false;draw()}
     throw Error(({401:body?.action==='login'?'密码不正确':'请重新登录',413:'照片太大，请换一张',429:'尝试过多，请稍后再试',400:'请检查内容和照片格式'})[res.status]||'云端连接失败，请稍后重试')
   }
   return res.json()
 }
 const headers={'Content-Type':'application/json'}
 const token=sessionStorage.getItem(keyName)
 if(token)headers.Authorization=token
 const res=await fetch('/api/collections',{headers,method:body?'POST':'GET',body:body?JSON.stringify(body):undefined,cache:'no-store'})
 if(!res.ok){
  if(res.status===401){sessionStorage.removeItem(keyName);owner=false;draw()}
  throw Error(({401:body?.action==='login'?'密码不正确':'请重新登录',413:'图片较大，请换一张更小的照片',429:'尝试过多，请稍后再试',400:'请检查填写的内容和照片格式'})[res.status]||'保存失败，请检查服务连接')
 }
 return res.json()
}
function draw(){
 admin.textContent=owner?'退出管理':'管理'
 render()
}
async function loadCollection(){
 try{
  if(location.protocol==='file:')throw Error()
  const next=await request()
  if(!next.wishes||!next.photos)throw Error()
  model=next;owner=model.owner;connected=true
 }catch{connected=false;owner=false}
 draw()
}
async function save(body){
 model=await request(body);draw()
}
function editor(title,fields,submit,label='保存'){
 box.querySelector('h2').textContent=title
 form.replaceChildren(tools,hint)
 hint.textContent=''
 for(const [name,caption,type,value,max] of fields){
  const field=document.createElement(type==='textarea'?'textarea':'input')
  if(type==='textarea')field.rows=4
  else field.type=type
  if(type==='file')field.accept='image/jpeg,image/png,image/webp'
  else field.value=value||''
  if(max)field.maxLength=max
  field.name=name;field.placeholder=caption;field.required=true;field.setAttribute('aria-label',caption)
  form.insertBefore(field,tools)
 }
 const btn=tools.lastElementChild
 btn.textContent=label
 form.onsubmit=async e=>{
  e.preventDefault()
  if(btn.disabled)return
  btn.disabled=true;hint.textContent='处理中…'
  try{await submit(Object.fromEntries(new FormData(form)));box.close()}
  catch(err){hint.textContent=err.message}
  finally{btn.disabled=false}
 }
 box.showModal()
}
admin.onclick=async()=>{
 if(!connected){
   if(location.protocol==='file:'){location.href='http://127.0.0.1:31876/'+location.pathname.split('/').pop();return}
   await loadCollection()
   if(!connected)return message('暂时无法连接管理服务，请稍后再试')
 }
 if(owner){
   try{await request({action:'logout'})}catch(err){message(err.message)}
   sessionStorage.removeItem(keyName);owner=false;draw();return
 }
 editor('站主管理',[['password','日记管理员密码','password','',128]],async values=>{
   const {key}=await request({action:'login',password:values.password})
   sessionStorage.setItem(keyName,key)
   await loadCollection()
   if(!owner)throw Error("登录未生效，请重试")
 },'登录')
}
window.addEventListener('pageshow',e=>{if(e.persisted)loadCollection()})
