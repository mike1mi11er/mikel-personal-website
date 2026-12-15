const fs=require('node:fs/promises')
const path=require('node:path')
const crypto=require('node:crypto')
const initial=require('./collection-data')
module.exports=function(dataDir,auth,json){
 const dir=path.resolve(dataDir,'collections'), file=path.join(dir,'public.json')
 const sessions=new Map(), attempts=new Map()
 let queue=Promise.resolve()
 async function read(){
   try{return JSON.parse(await fs.readFile(file,'utf8'))}
   catch(e){if(e.code==='ENOENT')return initial();throw e}
 }
 const invalid=()=>{throw new TypeError('Invalid input')}
 function text(value,max=120){
   if(typeof value!=='string'||!value.trim()||value.length>max)invalid()
   return value.trim()
 }
 async function write(input){
   const data=await read()
   const {action,id}=input
   const wish=data.wishes.find(w=>w.id===id)
   if(action==='wish'){
     const value=text(input.text)
     if(id){if(!wish)invalid();wish.text=value}
     else data.wishes.push({id:crypto.randomUUID(),text:value,done:false})
   }else if(action==='check'){
     if(!wish||typeof input.done!=='boolean')invalid()
     wish.done=input.done
   }else if(action==='removeWish'){
     if(!wish)invalid()
     data.wishes=data.wishes.filter(w=>w!==wish)
   }else if(action==='removePhoto'){
     const index=data.photos.findIndex(p=>p.id===id)
     if(index<0)invalid()
     data.photos.splice(index,1)
     
   }else if(action==='photo'){
     const note=text(input.note,500),title=text(input.title,50),date=text(input.date,10)
     if(id){
       const photo=data.photos.find(p=>p.id===id)
       if(!photo)invalid()
       Object.assign(photo,{note,title,date})
     }else{
       if(typeof input.image!=='string'||!input.image.startsWith('data:image/jpeg;base64,'))invalid()
       const img=Buffer.from(input.image.slice(23),'base64')
       if(img.length<100||img.length>4000000||img.readUIntBE(0,3)!==0xffd8ff||img.readUInt16BE(img.length-2)!==0xffd9)invalid()
       const uid=crypto.randomUUID()
       await fs.mkdir(dir,{recursive:true})
       await fs.writeFile(path.join(dir,uid+'.jpg'),img,{flag:'wx'})
       data.photos.unshift({id:uid,note,title,date,src:'/api/collections/'+uid+'.jpg'})
     }
   }else invalid()
   await fs.mkdir(dir,{recursive:true})
   await fs.writeFile(file+'.tmp',JSON.stringify(data),{mode:0o600})
   await fs.rename(file+'.tmp',file)
   if(action==='removePhoto'&&/^[a-f0-9-]{36}$/.test(id)){
     await fs.rm(path.join(dir,id+'.jpg'),{force:true})
   }
   return data
 }
 return async function(req,res,url){
   const fail=status=>json(res,status,{error:status})
   const match=url.pathname.match(/^\/api\/collections\/([a-f0-9-]{36}\.jpg)$/)
   if(match&&req.method==='GET'){
     if(!(await read()).photos.some(p=>p.id+'.jpg'===match[1]))return fail(404)
     const img=await fs.readFile(path.join(dir,match[1]))
     res.writeHead(200,{'Content-Type':'image/jpeg','X-Content-Type-Options':'nosniff'})
     return res.end(img)
   }
   if(url.pathname!=='/api/collections')return fail(404)
   const now=Date.now(),token=req.headers.authorization
   for(const [k,t] of sessions)if(t<=now)sessions.delete(k)
   const owner=sessions.has(token)
   if(req.method==='GET')return json(res,200,{...await read(),owner})
   if(req.method!=='POST'||req.headers['content-type']!=='application/json')return fail(405)
   if(req.headers.origin&&new URL(req.headers.origin).host!==req.headers.host)return fail(403)
   let size=0,chunks=[]
   for await(const chunk of req){
     size+=chunk.length
     if(size>(owner?5500000:2048))return fail(413)
     chunks.push(chunk)
   }
   let input
   try{input=JSON.parse(Buffer.concat(chunks))}catch{return fail(400)}
   if(input?.action==='login'){
     const ip=req.socket.remoteAddress
     const a=attempts.get(ip)
     const limit=a&&a.until>now?a:{until:now+900000,count:0}
     if(limit.count>=5)return fail(429)
     if(typeof input.password!=='string'||!input.password||input.password.length>128)return fail(401)
     if(!crypto.timingSafeEqual(crypto.scryptSync(input.password,auth.salt,32),Buffer.from(auth.hash,'hex'))){
       limit.count++;attempts.set(ip,limit);return fail(401)
     }
     attempts.delete(ip)
     const key='Bearer '+crypto.randomBytes(32).toString('hex')
     sessions.set(key,now+3600000)
     return json(res,200,{key})
   }
   if(!owner)return fail(401)
   if(input?.action==='logout'){sessions.delete(token);return json(res,200,{ok:true})}
   const task=queue.then(()=>write(input))
   queue=task.catch(()=>{})
   try{return json(res,200,{...await task,owner:true})}
   catch(e){if(e instanceof TypeError)return fail(400);throw e}
 }
}
