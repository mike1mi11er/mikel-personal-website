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
let pause=0
window.rotatePreview=(dx,dy)=>{turn.rotation.z+=dx;turn.rotation.x=Math.max(-.7,Math.min(.7,turn.rotation.x+dy));pause=performance.now()+1200}
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;let last=0;
function render(time){if(last&&!reduced&&time>pause)turn.rotation.z+=Math.min((time-last)/1000,.05)*.28;last=time;renderer.render(scene,camera);requestAnimationFrame(render)}requestAnimationFrame(render);
