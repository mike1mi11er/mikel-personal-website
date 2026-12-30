const preview=location.search.includes('preview');
if(preview) document.body.className='preview';
const message=document.querySelector('#status');
async function init(){
 const scene=new THREE.Scene(),camera=new THREE.OrthographicCamera(-1,1,1,-1,.1,80);
 const renderer=new THREE.WebGLRenderer({alpha:true,antialias:true});
 const canvas=renderer.domElement;
 document.body.append(canvas);
 renderer.setPixelRatio(Math.min(devicePixelRatio,preview?1.25:2));
 const load=new THREE.TextureLoader();
 const texture=name=>load.loadAsync('/talismans/'+name+'.webp').catch(()=>load.loadAsync('/talismans/'+name+'.png'));
 const [data,fu,trio]=await Promise.all([fetch('/talismans/motion.bin').then(r=>r.arrayBuffer()),texture('Fu'),texture('Trio')]);
 const dv=new DataView(data),parts=[];
 let ptr=0,clock=0;
 for(let f=0;f<30;f++)for(let i=0;i<4;i++){
  if(!f){
   const count=dv.getUint32(ptr,true),n=dv.getUint32(ptr+4,true);ptr+=8;
   const ix=new Uint16Array(n),uv=new Float32Array(n*2),rim=new Float32Array(n),g=new THREE.BufferGeometry(),pos=new THREE.BufferAttribute(new Float32Array(3*n),3);
   for(let j=0;j<n;j++,ptr+=8){
    ix[j]=dv.getUint16(ptr,true);uv[2*j]=dv.getUint16(ptr+2,true)/65535;uv[2*j+1]=dv.getUint16(ptr+4,true)/65535;rim[j]=+(dv.getUint16(ptr+6,true)===2)
   }
   g.setAttribute('position',pos);g.setAttribute('uv',new THREE.BufferAttribute(uv,2));g.setAttribute('rim',new THREE.BufferAttribute(rim,1));
   const mat=new THREE.ShaderMaterial({uniforms:{tex:{value:i?trio:fu},pulse:{value:0}},vertexShader:'attribute float rim; varying float edge; varying vec2 v;void main(){v=uv;edge=rim;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:`uniform sampler2D tex;uniform float pulse;varying vec2 v;varying float edge;
   void main(){vec3 c=texture2D(tex,v).rgb;
   float m=${['1.-smoothstep(.18,.53,c.g)','smoothstep(.38,.75,c.r)','1.-smoothstep(.26,.64,c.r)','smoothstep(.23,.54,c.g)'][i]};
   vec3 ink=vec3(${['1.,.19,.03','1.,.75,.26','.24,.83,1.','1.,.48,.09'][i]});
   gl_FragColor=vec4(mix(mix(c*.84,ink*pulse,m*.87),vec3(.82,.55,.21),edge),1.);}`});
   const mesh=new THREE.Mesh(g,mat);mesh.frustumCulled=false;scene.add(mesh);parts.push({count,ix,pos,mat,frames:[]})
  }
  const p=parts[i];p.frames.push(new Int16Array(data,ptr,p.count*3));ptr+=p.count*6
 }
 if(ptr!==data.byteLength)throw Error('mesh size');
 function pose(){
  const t=clock*.006%30,k=Math.floor(t),a=t-k;
  parts.forEach(({ix,pos,frames,mat},i)=>{
   const x=frames[k],y=frames[(k+1)%30];
   for(let j=0;j<ix.length;j++)for(let d=0;d<3;d++){const q=ix[j]*3+d;pos.array[j*3+d]=(x[q]+(y[q]-x[q])*a)/5000}
   pos.needsUpdate=true;mat.uniforms.pulse.value=1.24+.48*Math.sin(t*.419+i*3.48)
  })
 }
 camera.up.set(0,0,1);
 let angle=-.14,tilt=.11,zoom=1,auto=!matchMedia('(prefers-reduced-motion: reduce)').matches,visible=true;
 const spin=document.querySelector('#spin');
 function play(value){auto=value;spin.textContent=auto?'Pause':'Auto-rotate'}
 play(auto);
 function draw(){
   const w=innerWidth,h=innerHeight;
   if(!w||!h)return;
   const width=Math.max(10.6,7.6*w/Math.max(1,h-(preview?0:76)))/zoom;
   const height=width*h/w,shift=preview?0:height*24/h;
   Object.assign(camera,{left:-width/2,right:width/2,top:height/2-shift,bottom:-height/2-shift});
   camera.position.set(Math.sin(angle)*Math.cos(tilt),-Math.cos(angle)*Math.cos(tilt),Math.sin(tilt)).multiplyScalar(22);
   camera.lookAt(0,0,0);camera.updateProjectionMatrix();pose();renderer.render(scene,camera);
   canvas.dataset.angle=angle.toFixed(3);canvas.dataset.zoom=zoom.toFixed(3);
 }
 function resize(){renderer.setSize(innerWidth,innerHeight,false);draw()}
 addEventListener('resize',resize);resize();message.remove();
 new IntersectionObserver(([e])=>visible=e.isIntersecting).observe(canvas);
 let last=0;
 function tick(t){
   if(auto&&visible&&t-last>=(preview?50:30)){clock+=Math.min(t-last,65);angle+=Math.min(t-last,65)*.00024;draw();last=t}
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


