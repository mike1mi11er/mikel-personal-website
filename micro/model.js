(()=>{const script=document.currentScript,stage=document.querySelector('.stage');let renderer;try{renderer=new THREE.WebGLRenderer({alpha:true,antialias:true})}catch(e){stage.classList.add('webgl-error');return}renderer.setPixelRatio(Math.min(devicePixelRatio||1,2));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;stage.prepend(renderer.domElement);const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(32,1,.1,100);camera.position.z=10;scene.add(new THREE.HemisphereLight(0xffffff,0x74606b,1.5));for(const [x,y,z,i] of [[-4,5,5,1.8],[4,3,-5,1.1],[4,1,4,.6]]){const l=new THREE.DirectionalLight(0xffffff,i);l.position.set(x,y,z);scene.add(l)}const object=new THREE.Group();scene.add(object);fetch(`${script.dataset.model}.json`).then(r=>{if(!r.ok)throw Error();return r.json()}).then(meshes=>{for(const m of meshes){const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(m.position,3));geo.setIndex(m.index);if(m.normal)geo.setAttribute('normal',new THREE.Float32BufferAttribute(m.normal,3));else geo.computeVertexNormals();object.add(new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color:0xc8d0d2,metalness:.1,roughness:.83,side:THREE.DoubleSide})))}const spin=object.rotation.y;object.rotation.y=0;const box=new THREE.Box3().setFromObject(object),size=box.getSize(new THREE.Vector3()),center=box.getCenter(new THREE.Vector3());for(const mesh of object.children)mesh.position.sub(center);object.scale.setScalar(4.5/Math.max(size.x,size.y,size.z));object.rotation.x=-.25;object.rotation.y=spin;}).catch(()=>stage.classList.add('webgl-error'));function resize(){const {width,height}=stage.getBoundingClientRect();if(!width||!height)return;renderer.setSize(width,height,false);camera.aspect=width/height;camera.position.z=camera.aspect<.85?12:10;camera.updateProjectionMatrix()}new ResizeObserver(resize).observe(stage);resize();let fitted,cam;
function renderDesk(){
 if(!location.search.includes('desk'))return renderer.render(scene,camera)
 const root=object
 root.rotation.x=0
 if(!root.children.length)return
 if(!fitted){
 const spin=root.rotation.y;root.rotation.y=0
 root.updateMatrixWorld(true)
 let r=0,low=Infinity,high=-Infinity
 const v=new THREE.Vector3()
 root.traverse(m=>{const p=m.geometry?.attributes.position;if(!p)return
 for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(m.matrixWorld);const h=v.y;r=Math.max(r,Math.hypot(v.x,v.z));low=Math.min(low,h);high=Math.max(high,h)}})
 root.rotation.y=spin
 if(!r)return
 fitted={r,low,high}
 }
 const {r,low,high}=fitted
 const diameter=Math.max(2*r/.565,(high-low)/.51)
 const tilt=parent.innerWidth<=780?.145:.17
 const offset=low*Math.cos(tilt)+diameter*.22
 cam??=new THREE.OrthographicCamera(-diameter/2,diameter/2,diameter/2+offset,-diameter/2+offset,.001,diameter*8)
 cam.position.set(0,Math.sin(tilt),Math.cos(tilt))
 cam.position.multiplyScalar(diameter*3);cam.lookAt(0,0,0);renderer.render(scene,cam);if(!document.documentElement.dataset.drawn)document.documentElement.dataset.drawn='yes';
}
let dragX=null,until=0;
if(location.search.includes('desk')){
stage.style.touchAction='none';stage.style.cursor='grab';
stage.onpointerdown=e=>{dragX=e.clientX;stage.setPointerCapture(e.pointerId);stage.style.cursor='grabbing'};
stage.onpointermove=e=>{if(dragX!==null){object.rotation.y+=(e.clientX-dragX)*.014;dragX=e.clientX}}
stage.onlostpointercapture=()=>{dragX=null;until=performance.now()+900;stage.style.cursor='grab'}
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)');let last=performance.now();function animate(now){const dt=Math.min((now-last)/1000,.1);last=now;if(dragX===null&&now>until&&!reduced.matches)object.rotation.y-=dt*.22;renderDesk();requestAnimationFrame(animate)}requestAnimationFrame(animate)})();





