const preview = new URLSearchParams(location.search).has('preview');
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
fetch('rabbit-color.json').then(r=>{if(!r.ok)throw Error(r.status);return r.json()}).then(data=>{
  data.meshes.forEach(part=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(part.p,3));g.setIndex(part.i);g.computeVertexNormals();if(part.vc)g.setAttribute('color',new THREE.Float32BufferAttribute(part.vc,3));const m=new THREE.MeshStandardMaterial({color:part.vc?0xffffff:new THREE.Color(...part.c),vertexColors:!!part.vc,roughness:1,side:THREE.DoubleSide});turn.add(new THREE.Mesh(g,m));});
  const positions=[],colors=[];for(let i=0;i<data.hair.length;i+=9){positions.push(...data.hair.slice(i,i+6));colors.push(...data.hair.slice(i+6,i+9),...data.hair.slice(i+6,i+9));}
  const hg=new THREE.BufferGeometry();hg.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));hg.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));turn.add(new THREE.LineSegments(hg,new THREE.LineBasicMaterial({vertexColors:true,transparent:true,opacity:.65})));
  const box=new THREE.Box3().setFromObject(turn),center=box.getCenter(new THREE.Vector3()),size=box.getSize(new THREE.Vector3());turn.children.forEach(child=>child.position.sub(center));
  const radius=Math.max(size.x,size.y,size.z);camera.position.set(0,-radius*2.65,radius*.17);camera.lookAt(0,0,0);camera.near=radius/100;camera.far=radius*100;camera.updateProjectionMatrix();loading.remove();
}).catch(()=>{loading.textContent='模型暂时无法加载，请稍后重试';});
let fitted,cam;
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
function render(time){if(dragX===null&&time>until&&last&&!reduced)turn.rotation.z+=Math.min((time-last)/1000,.05)*.28;last=time;renderDesk();requestAnimationFrame(render)}requestAnimationFrame(render);


