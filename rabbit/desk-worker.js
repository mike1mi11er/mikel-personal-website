importScripts('../pcb/three.min.js')
let renderer,cam,turnModel,paused=false,last=0,drag=false,reduced=false,until=0
const scene=new THREE.Scene()
scene.add(new THREE.HemisphereLight(0xfff8f2,0x827268,1.25));
const light=new THREE.DirectionalLight(0xffffff,1.15);light.position.set(-5,-8,12);scene.add(light);
const fill=new THREE.DirectionalLight(0xffe2d5,.45);fill.position.set(6,4,6);scene.add(fill);
const turn = new THREE.Group();scene.add(turn);

function render(time){
 if(paused)return
 if(!drag&&!reduced&&time>until&&last)turn.rotation.z+=Math.min(time-last,50)*.00028
 last=time
 renderer.render(scene,cam)
 requestAnimationFrame(render)
}
async function start(d){
 paused=d.paused;reduced=d.reduced
 const data=fetch('desk.bin').then(r=>r.arrayBuffer())
 renderer=new THREE.WebGLRenderer({canvas:d.canvas,alpha:true,antialias:true})
 renderer.setSize(d.size,d.size,false)
 const buf=await data
 let fitted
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
 fitted={"r":5.257874762760079,"low":-4.587050147354603,"high":4.587050147354603};
 const {r,low,high}=fitted
 const diameter=Math.max(2*r/.565,(high-low)/.51),tilt=d.mobile?.145:.17,shift=low*Math.cos(tilt)+diameter*.22
 cam=new THREE.OrthographicCamera(-diameter/2,diameter/2,diameter/2+shift,-diameter/2+shift,.001,diameter*8)
 cam.up.set(0,0,1);cam.position.set(0,-Math.cos(tilt),Math.sin(tilt)).multiplyScalar(diameter*3);cam.lookAt(0,0,0)
 renderer.render(scene,cam);postMessage('ready')
 if(!paused)requestAnimationFrame(render)
}
onmessage=({data:d})=>{
 if(d.canvas)start(d).catch(()=>postMessage('failed'))
 else if(d.resume&&paused){paused=false;if(cam)requestAnimationFrame(render)}
 else if(d.size&&renderer)renderer.setSize(d.size,d.size,false)
 else if('drag' in d){drag=d.drag;until=performance.now()+900;turn.rotation.z+=d.dx*.014}
}
