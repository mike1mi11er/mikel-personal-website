const base='https://ubook-d4gh9iup82fa06eae-1522777626.ap-shanghai.app.tcloudbase.com/mikel-'
export default {
 async fetch(req,env){
  const url=new URL(req.url)
  const match=/^\/api\/(collections|board|diary)$/.exec(url.pathname)
  if(!match)return env.ASSETS.fetch(req)
  if(!['GET','POST'].includes(req.method))return new Response(null,{status:405})
  const post=req.method==='POST'
  if(post && (req.headers.get('Origin')!==url.origin || !req.headers.get('Content-Type')?.startsWith('application/json')))return new Response(null,{status:403})
  const route=match[1]
  const options={method:req.method,redirect:'manual',headers:{'Content-Type':'application/json'}}
  if(route==='collections'){
   options.method='POST'
   options.headers['Content-Type']='text/plain;charset=UTF-8'
   let data
   try{data=post?await req.json():{}}catch{return new Response(null,{status:400})}
   options.body=JSON.stringify({...data,token:req.headers.get('Authorization')})
  }else if(post)options.body=await req.text()
  try{
   const result=await fetch(base+route,options)
   if(result.status>=300 && result.status<400)return new Response(null,{status:502})
   return new Response(result.body,{status:result.status,headers:{'Content-Type':'application/json;charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}})
  }catch{return new Response(null,{status:502})}
 }
}

