(() => {
 const modal = document.querySelector('#tribute');
 const phrase = document.querySelector('.top-phrase');
 const authors = ['Ashish Vaswani','Noam Shazeer','Niki Parmar','Jakob Uszkoreit','Llion Jones','Aidan N. Gomez','Lukasz Kaiser','Illia Polosukhin'];
 modal.querySelector('svg').innerHTML = authors.map((name,i) => {
   const x = 10+i*43;
   return '<path d="M139 46 Q'+(139+x)/2+' '+(4+Math.abs(i-3)*3)+' '+x+' 46" fill="none" stroke="currentColor" opacity=".55" pathLength="1" stroke-dasharray="1"/><text x="'+x+'" y="51" text-anchor="middle" fill="currentColor" font-size="16"><title>'+name+'</title>✦</text>';
 }).join('');
 phrase.setAttribute('aria-haspopup','dialog');
 phrase.addEventListener('click', () => {
   phrase.disabled = true;
   setTimeout(() => {
     phrase.disabled = false;
     modal.showModal();
     modal.scrollTop = 0;
   }, matchMedia('(prefers-reduced-motion:reduce)').matches ? 0 : 80);
 });
 modal.querySelector('.dismiss').onclick = () => modal.close();
 modal.addEventListener('click', e => {
   const r = modal.getBoundingClientRect();
   if(e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) modal.close();
 });
 modal.onclose = () => phrase.focus({preventScroll:true});
})();
;(()=>{
const scene=document.querySelector('#scene'),rig=document.querySelector('#rig'),image=new Image(),reduced=matchMedia('(prefers-reduced-motion:reduce)')
const nodes=[],pi=Math.PI,clamp=(v,a,b)=>Math.max(a,Math.min(b,v))
let W,H,k,narrow,last=0,clock=0,angle=0,speed=0,pointer=null,skip=0,hot=-1,zoom=0,travel=null
function shape(tag,attrs){
 const e=document.createElementNS(rig.namespaceURI,tag)
 for(const key in attrs)e.setAttribute(key,attrs[key])
 rig.append(e);return e
}
function wire(width){
 const edge=shape('path',{fill:'none',stroke:'#422a25','stroke-width':width+1.25})
 const core=shape('path',{fill:'none',stroke:width>1?'url(#metal)':'#a77d61','stroke-width':width})
 return d=>{edge.setAttribute('d',d);core.setAttribute('d',d)}
}
const rods=[wire(2.6),wire(2.6),wire(2.1),wire(2.2)],top=wire(1.55)
function ring(){const r=shape('ellipse',{rx:6,ry:8,fill:'none',stroke:'url(#metal)','stroke-width':3,style:'filter:drop-shadow(1px 1px .4px #251914)'})
return (x,y)=>{r.setAttribute('cx',x);r.setAttribute('cy',y)}}
const hub=ring(),joint=ring()
function prepare(){
 const ctx=document.querySelector('#signature canvas').getContext('2d')
 ctx.drawImage(image,31,26,160,48,0,0,160,48)
 const logo=ctx.getImageData(0,0,160,48)
 for(let i=0;i<logo.data.length;i+=4){logo.data[i+3]=clamp((139-logo.data[i])*2.2,0,255);logo.data[i]=logo.data[i+1]=logo.data[i+2]=12}
 ctx.putImageData(logo,0,0)
 parts.forEach(([name,file,x,y,w,h,ax,ay,lx,ly,path],i)=>{
 const a=document.createElement('a'),canvas=document.createElement('canvas')
 a.href=file+'.html';a.className='piece';a.draggable=false;a.style.width=w+'px';a.style.height=h+'px'
 paintPiece(canvas,image,i)
 const shadow=document.createElement('canvas');shadow.width=w;shadow.height=h;shadow.className='shade'
 const s=shadow.getContext('2d');s.drawImage(canvas,0,0);s.globalCompositeOperation='source-in';s.fillStyle='#282347';s.fillRect(0,0,w,h)
 const label=document.createElement('span');label.className='label';label.textContent=name
 a.append(canvas,label);if(i===1)a.append(Object.assign(document.createElement('i'),{className:'lamp'}))
 scene.prepend(shadow);scene.append(a)
 if(i===1){s.globalCompositeOperation="source-atop";s.globalAlpha=.58;s.drawImage(canvas,0,0)}
 const n={a,shadow,label,w,h,ax:ax-x,ay:ay-y,lx:lx-x,ly:ly-y,line:wire(.85),ring:ring(),theta:0,v:0,heat:0}
 nodes.push(n)
 a.onpointerenter=e=>{if(!pointer&&e.pointerType!=='touch'){hot=i;n.v+=i===1?.07:.23}}
 a.onpointerleave=()=>{if(hot===i)hot=-1}
 a.onclick=e=>{
 if(e.detail&&performance.now()<skip){e.preventDefault();return}
 if(e.ctrlKey||e.metaKey||e.shiftKey||reduced.matches)return
 
 }
 })
 resize();requestAnimationFrame(frame)
}
const phone=[[174,240,.99],[352,657,1.12],[592,198,.98],[158,962,1.08],[620,963,1.2],[500,1140,1]]
function resize(){
 narrow=innerWidth<=innerHeight;W=narrow?780:1672;H=narrow?1480:941
 k=Math.min(innerWidth/W,innerHeight/H)
 scene.style.width=W+'px';scene.style.height=H+'px'
 nodes.forEach((n,i)=>{
 const [x,y,scale]=narrow?phone[i]:[parts[i][6],parts[i][7],1]
 Object.assign(n,{x,y,scale})
 n.label.style.left=(narrow?n.w/2:n.lx)+'px';n.label.style.top=(narrow?n.h+29:n.ly)+'px'
 })
}
window.addEventListener('resize',resize)
const drag=e=>{
 if(!pointer||pointer.id!==e.pointerId)return
 const dx=e.clientX-pointer.x,dy=e.clientY-pointer.y
 pointer.dist+=Math.hypot(dx,dy)
 if(pointer.dist>5){
 document.body.classList.add('dragging')
 const da=dx/innerWidth*2.8
 angle=clamp(angle+da,-.95,.95);speed=clamp(.65*speed+.35*da*1000/Math.max(12,e.timeStamp-pointer.t),-2,2)
 nodes.forEach((n,i)=>n.v=clamp(n.v-da*(pointer.n===n?3:.52),-1.4,1.4))
 if(pointer.n)pointer.n.theta=clamp(pointer.n.theta-dx/(k*380),-.32,.32)
 }
 Object.assign(pointer,{x:e.clientX,y:e.clientY,t:e.timeStamp})
}
window.addEventListener('pointerdown',e=>{
 if(e.button!==0||e.target.closest('button,dialog')||pointer||travel)return
 pointer={id:e.pointerId,x:e.clientX,y:e.clientY,t:e.timeStamp,dist:0,n:nodes.find(n=>n.a.contains(e.target))}
 speed=0
})
window.addEventListener('pointermove',drag)
function release(){if(pointer?.dist>5)skip=performance.now()+350;pointer=null;document.body.classList.remove('dragging')}
for(const ev of ['pointerup','pointercancel','blur'])window.addEventListener(ev,release)
document.querySelector('#turn').onclick=()=>{speed=angle>0?-2.1:2.1;nodes.forEach((n,i)=>n.v=.45*Math.cos(i))}
document.querySelector('#signature').onclick=()=>{angle=speed=0;nodes.forEach(n=>n.v=n.theta=0)}
document.querySelector('#email').onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText(siteConfig.email);b.textContent='Copied ✓'}catch{location.href='mailto:'+siteConfig.email}setTimeout(()=>b.textContent='Email ↗',1800)}
window.onpageshow=e=>{travel=null;zoom=0;}
function frame(time){
 if(document.documentElement.classList.contains('in-flight')&&last){requestAnimationFrame(frame);return}
 const dt=Math.min(.034,(time-last)/1000);last=time
 const breeze=reduced.matches?0:1
 clock+=dt*breeze
 if(!pointer){speed+=(-5.4*angle-2.65*speed)*dt;angle=clamp(angle+speed*dt,-1,1)}
 const sin=Math.sin,cos=Math.cos,t=clock,yaw=angle+breeze*.04*sin(t*.54),cx=narrow?390:826,cy=narrow?126:124
 const tilt=.015*breeze*sin(t*1.09)+angle*.048
 function point(x,y,z=0){
 const dx=x-cx,depth=dx*sin(yaw)+z*cos(yaw)
 return [cx+(dx*cos(yaw)-z*sin(yaw))*(1+depth/4200),y+dx*tilt+depth*.035,1+depth/4300]
 }
 const P=(x,y,z)=>point(x,y,z).slice(0,2).join(' ')
 top('M'+cx+' -2500V'+cy);hub(cx,cy)
 const tips=narrow?[[174,158],[352,340],[592,142],[158,804],[620,763],[500,937]]:[[253,101],[667,271],[1145,126],[209,476],[1499,340],[1118,491]]
 const zs=[42,0,-45,58,12,-14]
 const anchors=tips.map(([x,y],i)=>point(x,y,zs[i]))
 const A=i=>anchors[i].slice(0,2).join(' ')
 const J=narrow?P(410,184):P(860,168)
 joint(...J.split(' '))
 rods[0]('M'+A(0)+' Q'+(narrow?P(256,97):P(487,26))+' '+P(cx,cy)+' L'+J)
 rods[1]('M'+A(1)+' Q'+(narrow?P(348,226):P(742,231))+' '+J+' Q'+(narrow?P(514,108):P(1030,92))+' '+A(2))
 let lightX=-113+12*sin(t*.32),lightY=108+9*sin(t*.24)
 nodes.forEach((n,i)=>{
 const [sx,sy,depth]=anchors[i],len=n.y-tips[i][1]
 n.ring(sx,sy)
 const wind=(i===1?.48:1)*breeze*(.032*sin(t*1.6+i*2)+.02*sin(t*.98+i))+(hot===i?(i===1?.009:.032):0)
 const freq=clamp(2100/len,9,23)
 n.v+=((wind-n.theta)*freq-1.86*n.v-.14*speed)*dt
 n.theta=clamp(n.theta+n.v*dt,-.37,.37)
 n.heat+=((i===hot?1:0)-n.heat)*dt*6
 const x=sx-len*sin(n.theta),y=sy+len*cos(n.theta)
 n.line('M'+sx+' '+(sy+5)+' L'+x+' '+y)
 const rot=n.theta*.79+.019*breeze*sin(t*1.42+i*3)+angle*.055
 const scale=n.scale*depth*(1+(i===1?.018:.055)*n.heat)
 const twist=i===1?cos(.25*yaw):cos(.58*yaw+.14*breeze*sin(t*1.12+i))
 const pose=' rotate('+rot+'rad) scale('+scale*twist+','+scale+') translate('+-n.ax+'px,'+-n.ay+'px)'
 n.a.style.transformOrigin=n.shadow.style.transformOrigin='0 0'
 n.a.style.transform='translate('+x+'px,'+y+'px)'+pose
 n.shadow.style.transform='translate('+(x+lightX*depth*(narrow?.5:1))+'px,'+(y+lightY*depth*(narrow?.5:1))+'px)'+pose
 n.a.style.zIndex=Math.round(depth*100)
 n.a.classList.toggle('lit',i===1&&hot<0)
 n.label.style.transform=(narrow?'translate(-50%,-50%)':'translate(-5px,-50%)')+' rotate('+-rot+'rad) scaleX('+1/twist+')'
 n.px=x;n.py=y;n.attach=(u,v)=>[x+scale*(u*twist*cos(rot)-v*sin(rot)),y+scale*(u*twist*sin(rot)+v*cos(rot))].join(" ")
 })
 const sw=nodes[1],house=nodes[2]
 if(narrow){
 rods[2]('M'+A(3)+' Q'+P(214,730)+' '+sw.attach(-89,104))
 rods[3]('M'+A(5)+' Q'+P(530,833)+' '+sw.attach(142,75)+' Q'+P(568,714)+' '+A(4))
 }else{
 rods[2]('M'+A(3)+' C'+P(314,388)+' '+P(468,317)+' '+A(1))
 rods[3]('M'+A(5)+' Q'+P(1142,455)+' '+house.attach(111,191)+' Q'+P(1406,321)+' '+A(4))
 }
 let dx=0,dy=0
 if(travel){
 const q=clamp((time-travel.start)/270,0,1);zoom=q*q
 dx=(W/2-travel.n.px)*zoom;dy=(H/2-travel.n.py)*zoom
 if(q===1){location.assign(travel.url);return}
 }
 scene.style.transform='scale('+k*(1+zoom*.4)+') translate('+(-W/2+dx)+'px,'+(-H/2+dy)+'px)'
 requestAnimationFrame(frame)
}
image.onload=prepare;image.src='composition.png'
})()



