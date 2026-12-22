const $ = id => document.getElementById(id);
let entries=[], page=0;
function draw(){const item=entries[page];$('entry-date').textContent=item?item.date:'THE FIRST PAGE';$('entry-title').textContent=item?item.title:'故事，正在酝酿中';$('entry-body').textContent=item?item.body:'这里还没有日记。\n等一个值得记录的时刻，再从这一页开始。';$('left-number').textContent=String(page*2+1).padStart(2,'0');$('right-number').textContent=String(page*2+2).padStart(2,'0');$('book-count').textContent=entries.length?`${page+1} / ${entries.length}`:'0 / 0';$('previous').disabled=page===0;$('next').disabled=page>=entries.length-1;}
async function load(){try{const response=await fetch('/api/diary');if(!response.ok)throw Error();entries=await response.json();page=Math.min(page,Math.max(0,entries.length-1));$('diary-status').textContent='';draw()}catch{$('diary-status').textContent='日记服务暂未连接，无法读取或保存日记。';draw()}}
$('previous').onclick=()=>{if(page>0){page--;draw()}};$('next').onclick=()=>{if(page<entries.length-1){page++;draw()}};
$('write').onclick=()=>{$('form-status').textContent='';$('entry-input-date').value=new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,10);$('editor-dialog').showModal()};$('close-dialog').onclick=()=>$('editor-dialog').close();
$('editor').onsubmit=async e=>{e.preventDefault();$('form-status').textContent='正在保存…';try{const response=await fetch('/api/diary',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({password:$('password').value,title:$('entry-input-title').value,date:$('entry-input-date').value,body:$('entry-input-body').value})});if(!response.ok){$('form-status').textContent=response.status===401?'密码不正确，请重试。':response.status===429?'尝试次数过多，请 15 分钟后再试。':'保存失败，请检查日记服务。';return}$('editor').reset();$('editor-dialog').close();page=0;await load()}catch{$('form-status').textContent='无法连接日记服务，请稍后重试。'}};
draw();load();


