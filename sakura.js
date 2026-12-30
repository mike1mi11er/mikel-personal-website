const preview=location.search.includes('preview');
if(preview) document.body.className='preview';
const message=document.querySelector('#status');
async function init(){
 const scene=new THREE.Scene(),camera=new THREE.OrthographicCamera(-1,1,1,-1,.1,80);
 const renderer=new THREE.WebGLRenderer({alpha:true,antialias:true});
 const canvas=renderer.domElement;
 document.body.append(canvas);
 renderer.setPixelRatio(Math.min(devicePixelRatio,preview?1.25:2));
 const response=await fetch(preview?'/bud.bin':'/bloom.bin');
 if(!response.ok) throw Error(response.status);
 const bytes=await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
 const [count,length]=new Uint32Array(bytes,0,2),start=8+4*length;
 const geo=new THREE.BufferGeometry();
 geo.setIndex(new THREE.BufferAttribute(new Uint32Array(bytes,8,length),1));
 geo.setAttribute('position',new THREE.Float32BufferAttribute(new Int16Array(bytes,start,count*3),3));
 geo.scale(.00025,.00025,.00025);
 geo.setAttribute('color',new THREE.BufferAttribute(new Uint8Array(bytes,start+6*count,count*3),3,true));
 geo.computeVertexNormals();
 const model=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({vertexColors:true,roughness:.88,side:THREE.DoubleSide}));
 scene.add(model,new THREE.HemisphereLight(0xfff7fa,0x95839a,1.5));
 function sun(x,y,z,power,color){const l=new THREE.DirectionalLight(color,power);l.position.set(x,y,z);scene.add(l)}
 sun(-5,-6,9,2.15,0xfff3de);sun(4,4,6,2,0xffeaff);sun(5,-3,1,.55,0xffeddf);
 camera.up.set(0,0,1);
 let angle=-.14,tilt=.23,zoom=1,auto=!matchMedia('(prefers-reduced-motion: reduce)').matches,visible=true;
 const spin=document.querySelector('#spin');
 function play(value){auto=value;spin.textContent=auto?'Pause':'Auto-rotate'}
 play(auto);
 function draw(){
   const w=innerWidth,h=innerHeight;
   if(!w||!h)return;
   const width=Math.max(12.9,7.4*w/Math.max(1,h-(preview?0:76)))/zoom;
   const height=width*h/w,shift=preview?0:height*24/h;
   Object.assign(camera,{left:-width/2,right:width/2,top:height/2-shift,bottom:-height/2-shift});
   camera.position.set(Math.sin(angle)*Math.cos(tilt),-Math.cos(angle)*Math.cos(tilt),Math.sin(tilt)).multiplyScalar(22);
   camera.lookAt(0,0,0);camera.updateProjectionMatrix();renderer.render(scene,camera);
   canvas.dataset.angle=angle.toFixed(3);canvas.dataset.zoom=zoom.toFixed(3);
 }
 function resize(){renderer.setSize(innerWidth,innerHeight,false);draw()}
 addEventListener('resize',resize);resize();message.remove();
 new IntersectionObserver(([e])=>visible=e.isIntersecting).observe(canvas);
 let last=0;
 function tick(t){
   if(auto&&visible&&t-last>=(preview?50:30)){angle+=Math.min(t-last,65)*.00024;draw();last=t}
   requestAnimationFrame(tick)
 }
 requestAnimationFrame(tick);
 if(preview)return;
 spin.onclick=()=>play(!auto);
 document.querySelector('#reset').onclick=()=>{angle=-.14;tilt=.23;zoom=1;play(false);draw()};
 const points=new Map(),distance=()=>{const [a,b]=points.values();return Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)};
 function scale(v){zoom=Math.max(.65,Math.min(4,zoom*v));draw()}
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);points.set(e.pointerId,e);play(false)};
 canvas.onlostpointercapture=canvas.onpointercancel=canvas.onpointerup=e=>points.delete(e.pointerId);
 canvas.onpointermove=e=>{
   const old=points.get(e.pointerId);if(!old)return;
   const d=points.size===2?distance():0;points.set(e.pointerId,e);
   if(d>0)return scale(distance()/d);
   angle-=(e.clientX-old.clientX)*5/innerWidth;
   tilt=Math.max(-1.55,Math.min(1.55,tilt+(e.clientY-old.clientY)*4/innerHeight));draw()
 };
 canvas.addEventListener('wheel',e=>{e.preventDefault();play(false);scale(Math.exp(-e.deltaY*.0015))},{passive:false});
}
init().catch(e=>{console.error(e);message.textContent='Can’t load the model. Enable WebGL and refresh.'});
