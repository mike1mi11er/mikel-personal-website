(()=>{const preview = new URLSearchParams(location.search).has('preview');
if (preview) document.body.classList.add('preview');
const stage = document.getElementById('stage');
const loading = document.getElementById('loading');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(32, 1, .01, 1000);
camera.up.set(0,0,1);
const renderer = new THREE.WebGLRenderer({antialias:true,alpha:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));
renderer.setClearColor(0x000000,0);
renderer.outputColorSpace = THREE.SRGBColorSpace;
stage.appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xfff8f2,0x827268,1.25));
const light=new THREE.DirectionalLight(0xffffff,1.15);light.position.set(-5,-8,12);scene.add(light);
const fill=new THREE.DirectionalLight(0xffe2d5,.45);fill.position.set(6,4,6);scene.add(fill);
const turn = new THREE.Group();scene.add(turn);
function resize(){const width=stage.clientWidth,height=stage.clientHeight;camera.aspect=width/height;camera.updateProjectionMatrix();renderer.setSize(width,height,false)}
resize();new ResizeObserver(resize).observe(stage);
fetch('desk.bin').then(r=>r.arrayBuffer()).then(buf=>{
 let offset=0
 function take(n,Type=Float32Array){const array=new Type(buf,offset,n);offset+=4*n;return array}
 const center=new THREE.Vector3(...[0.03554987907409668,0.08434998989105225,4.500950150191784])
 for(const m of [{"p":209700,"i":419436,"c":[0.8,0.8,0.8],"vc":true},{"p":10464,"i":20916,"c":[0.8,0.8,0.8],"vc":true},{"p":9312,"i":18612,"c":[0.8,0.8,0.8],"vc":true},{"p":5856,"i":11700,"c":[0.8,0.8,0.8],"vc":true},{"p":105876,"i":211740,"c":[0.8,0.8,0.8],"vc":true},{"p":7494,"i":14976,"c":[0.89,0.54,0.64],"vc":false},{"p":3552,"i":7092,"c":[0.22,0.105,0.19],"vc":false},{"p":2400,"i":4788,"c":[0.91,0.78,0.7],"vc":false},{"p":2400,"i":4788,"c":[0.91,0.78,0.7],"vc":false},{"p":2400,"i":4788,"c":[0.91,0.78,0.7],"vc":false},{"p":2400,"i":4788,"c":[0.91,0.78,0.7],"vc":false},{"p":2400,"i":4788,"c":[0.91,0.78,0.7],"vc":false},{"p":2400,"i":4788,"c":[0.91,0.78,0.7],"vc":false},{"p":3552,"i":7092,"c":[0.22,0.105,0.19],"vc":false},{"p":2400,"i":4788,"c":[0.91,0.78,0.7],"vc":false},{"p":2400,"i":4788,"c":[0.91,0.78,0.7],"vc":false},{"p":2400,"i":4788,"c":[0.91,0.78,0.7],"vc":false},{"p":2400,"i":4788,"c":[0.91,0.78,0.7],"vc":false},{"p":2400,"i":4788,"c":[0.91,0.78,0.7],"vc":false},{"p":2400,"i":4788,"c":[0.91,0.78,0.7],"vc":false},{"p":7494,"i":14976,"c":[0.8,0.8,0.8],"vc":true},{"p":7494,"i":14976,"c":[0.8,0.8,0.8],"vc":true},{"p":7494,"i":14976,"c":[0.8,0.8,0.8],"vc":true},{"p":7494,"i":14976,"c":[0.8,0.8,0.8],"vc":true},{"p":7494,"i":14976,"c":[0.8,0.8,0.8],"vc":true},{"p":7494,"i":14976,"c":[0.8,0.8,0.8],"vc":true},{"p":7494,"i":14976,"c":[0.8,0.8,0.8],"vc":true},{"p":110868,"i":0,"c":null,"vc":true}]){
   const g=new THREE.BufferGeometry()
   g.setAttribute('position',new THREE.BufferAttribute(take(m.p),3))
   if(m.i){g.setIndex(new THREE.BufferAttribute(take(m.i,Uint32Array),1));g.setAttribute('normal',new THREE.BufferAttribute(take(m.p),3))}
   if(m.vc)g.setAttribute('color',new THREE.BufferAttribute(take(m.p),3))
   const mesh=m.i?new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:m.vc?0xffffff:new THREE.Color(...m.c),vertexColors:m.vc,roughness:1,side:THREE.DoubleSide})):new THREE.LineSegments(g,new THREE.LineBasicMaterial({vertexColors:true,transparent:true,opacity:.65}))
   mesh.position.sub(center);turn.add(mesh)
 }
 fitted={"r":5.257874762760079,"low":-4.587050147354603,"high":4.587050147354603};loading.remove()
}).catch(()=>{const fallback=document.createElement('script');fallback.src='design.js';stage.replaceChildren(loading);renderer.dispose();document.body.append(fallback)})
let fitted,cam,disposed=false;
function renderDesk(){
 if(!location.search.includes('desk'))return renderer.render(scene,camera)
 const root=turn
 root.rotation.x=0
 if(!root.children.length)return
 if(!fitted){
 const spin=root.rotation.z;root.rotation.z=0
 root.updateMatrixWorld(true)
 let r=0,low=Infinity,high=-Infinity
 const v=new THREE.Vector3()
 root.traverse(m=>{const p=m.geometry?.attributes.position;if(!p)return
 for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(m.matrixWorld);const h=v.z;r=Math.max(r,Math.hypot(v.x,v.y));low=Math.min(low,h);high=Math.max(high,h)}})
 root.rotation.z=spin
 if(!r)return
 fitted={r,low,high}
 }
 const {r,low,high}=fitted
 const diameter=Math.max(2*r/.565,(high-low)/.51)
 const tilt=parent.innerWidth<=780?.145:.17
 const offset=low*Math.cos(tilt)+diameter*.22
 cam??=new THREE.OrthographicCamera(-diameter/2,diameter/2,diameter/2+offset,-diameter/2+offset,.001,diameter*8)
 cam.up.set(0,0,1);cam.position.set(0,-Math.cos(tilt),Math.sin(tilt))
 cam.position.multiplyScalar(diameter*3);cam.lookAt(0,0,0);renderer.render(scene,cam);if(!document.documentElement.dataset.drawn)document.documentElement.dataset.drawn='yes';
}
let dragX=null,until=0;
if(location.search.includes('desk')){
stage.style.touchAction='none';stage.style.cursor='grab';
stage.onpointerdown=e=>{dragX=e.clientX;stage.setPointerCapture(e.pointerId);stage.style.cursor='grabbing'};
stage.onpointermove=e=>{if(dragX!==null){turn.rotation.z+=(e.clientX-dragX)*.014;dragX=e.clientX}}
stage.onlostpointercapture=()=>{dragX=null;until=performance.now()+900;stage.style.cursor='grab'}
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;let last=0;
let suspended=false
addEventListener('desk-resume',()=>{if(suspended){suspended=false;last=0;requestAnimationFrame(render)}})
function render(time){if(dragX===null&&time>until&&last&&!reduced)turn.rotation.z+=Math.min((time-last)/1000,.05)*.28;last=time;renderDesk();if(fitted&&parent.frameElement?.dataset.preparing){suspended=true;return}if(!disposed)requestAnimationFrame(render)}requestAnimationFrame(render);


})();