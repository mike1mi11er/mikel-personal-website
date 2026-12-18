// Run behind HTTPS and set DIARY_PASSWORD and DIARY_DATA_DIR before starting.
const http=require('node:http'),fs=require('node:fs/promises'),syncfs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const root=__dirname, dataDir=process.env.DIARY_DATA_DIR;
let auth; try { auth=JSON.parse(syncfs.readFileSync(process.env.DIARY_AUTH_FILE || path.join(root,'.diary-private','auth.json'),'utf8')); if(!/^[a-f0-9]{32}$/.test(auth.salt)||!/^[a-f0-9]{64}$/.test(auth.hash)) throw Error(); } catch { console.error('Configure a valid private diary auth file.'); process.exit(1); }
if(!dataDir){console.error('Set DIARY_DATA_DIR to a persistent private directory.');process.exit(1)}
const board=require('./board-service')(dataDir);
const file=path.join(path.resolve(dataDir),'entries.json'),port=Number(process.env.PORT||3000);
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png','.webp':'image/webp','.txt':'text/plain; charset=utf-8','.md':'text/markdown; charset=utf-8'};
const models=new Set(['/micro/V1.json','/micro/V2.json','/micro/V3.json','/rabbit/rabbit.json','/rabbit/rabbit-color.json']);
const json=(res,status,value)=>{res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(JSON.stringify(value))};
const collections=require('./collections-service.cjs')(dataDir,auth,json);
async function readEntries(){try{const data=JSON.parse(await fs.readFile(file,'utf8'));if(!Array.isArray(data))throw Error('Invalid diary data');return data}catch(e){if(e.code==='ENOENT')return [];throw e}}
let queue=Promise.resolve(); const attempts=new Map();
const server=http.createServer(async(req,res)=>{try{const url=new URL(req.url,'http://localhost');if(url.pathname.startsWith('/api/collections'))return await collections(req,res,url);if(url.pathname==='/api/board')return await board(req,res);if(url.pathname==='/api/diary'){
 if(req.method==='GET')return json(res,200,await readEntries());
 if(req.method!=='POST')return json(res,405,{error:'method'});
 let data='';for await(const chunk of req){data+=chunk;if(Buffer.byteLength(data)>100000)return json(res,413,{error:'too large'})}let input;try{input=JSON.parse(data)}catch{return json(res,400,{error:'invalid'})}
 const ip=req.socket.remoteAddress, now=Date.now(); let attempt=attempts.get(ip); if(!attempt||attempt.until<=now){attempt={count:0,until:now+15*60*1000};attempts.set(ip,attempt)} if(attempt.count>=5)return json(res,429,{error:'too many attempts'}); const a=crypto.scryptSync(String(input.password||''),auth.salt,32),b=Buffer.from(auth.hash,'hex');if(!crypto.timingSafeEqual(a,b)){attempt.count++;return json(res,401,{error:'unauthorized'})} attempts.delete(ip);
 if(typeof input.title!=='string'||!input.title.trim()||input.title.length>100||typeof input.body!=='string'||!input.body.trim()||input.body.length>20000||typeof input.date!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(input.date))return json(res,400,{error:'invalid'});
 const entry={id:crypto.randomUUID(),date:input.date,title:input.title.trim(),body:input.body.trim()};const write=queue.then(async()=>{await fs.mkdir(path.dirname(file),{recursive:true});const entries=await readEntries();entries.unshift(entry);const tmp=file+'.tmp';await fs.writeFile(tmp,JSON.stringify(entries,null,2),{mode:0o600});await fs.rename(tmp,file)});queue=write.catch(()=>{});await write;return json(res,201,{ok:true});
 }
 if(req.method!=='GET'&&req.method!=='HEAD'){res.writeHead(405);return res.end()}
 let pathname=decodeURIComponent(url.pathname);
 if(pathname.endsWith('/'))pathname+='index.html';
 else if(!path.posix.extname(pathname))pathname+='.html';
 const target=path.resolve(root,'.'+pathname);
 const relative=path.relative(root,target);
 const type=models.has(pathname)?'application/json':types[path.extname(target).toLowerCase()];
 if(path.isAbsolute(relative)||relative.split(path.sep).some(part=>part.startsWith('.'))||!type||/^(server|board-service|_worker)\.js$/i.test(path.basename(target))){
   res.writeHead(404);return res.end()
 }
 const content=await fs.readFile(target);
 res.writeHead(200,{'Content-Type':type,'X-Content-Type-Options':'nosniff'});
 res.end(req.method==='HEAD'?undefined:content);
 }catch(e){res.writeHead(e.code==='ENOENT'?404:500);res.end('Request failed')}});
server.listen(port, process.env.DIARY_HOST || '127.0.0.1',()=>console.log(`Website listening on port ${port}`));



