/* The product is modeled in local Three.js, so the page has no CDN dependency. */
(() => {
  const boards = {
    light: {description:'A little light to carry, with a drawing on each side.', index:'01'},
    tree: {description:'A PCB ticket inspired by the shape and shade of trees.', index:'02', width:3.9, height:1.787, front:'tree-front.png', back:'tree-back.png'},
    tjcu: {description:'A swan card made for Tianjin University of Commerce.', index:'03', width:3.45, height:2.145, front:'tjcu-front.png', back:'tjcu-back.png'}
  };
  const name = document.body.dataset.board, board = boards[name];
  document.title = name + ' — Mikel';
  document.querySelector('h1').textContent = name;
  document.querySelector('.description').textContent = board.description;
  document.querySelector('.stage-index').textContent = board.index + ' / 03';
  document.querySelectorAll('.tabs a').forEach(a => a.classList.toggle('active', a.dataset.board === name));

  const stage = document.querySelector('.stage');
  let renderer;
  try { renderer = new THREE.WebGLRenderer({alpha:true, antialias:true, powerPreference:'high-performance'}); }
  catch (_) { stage.classList.add('webgl-error'); stage.setAttribute('aria-label','This browser could not display the 3D model.'); return; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.toneMappingExposure = 1;
  stage.prepend(renderer.domElement);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, .1, 100); camera.position.set(0,0,9.4);
  scene.add(new THREE.AmbientLight(0xffffff, .7));
  scene.add(new THREE.HemisphereLight(0xffffff,0xffffff,.2));
  function light(color, intensity, x,y,z) { const l=new THREE.DirectionalLight(color,intensity); l.position.set(x,y,z); scene.add(l); }
  light(0xffffff,.25,-4,5,5); light(0xffffff,.25,4,3,-5);
  let pendingMaps=0;const object = new THREE.Group(); scene.add(object); object.rotation.x = -.12;

  // Fine, low-contrast surface grain: it changes the normal, not the artwork.
  const grainSize=128, pixels=new Uint8Array(grainSize*grainSize*4); let seed=764239;
  for(let i=0;i<grainSize*grainSize;i++) {
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    const v=112+(seed>>>28); const p=i*4;
    pixels[p]=v; pixels[p+1]=v; pixels[p+2]=v; pixels[p+3]=255;
  }
  const grain=new THREE.DataTexture(pixels,grainSize,grainSize,THREE.RGBAFormat);
  grain.wrapS=grain.wrapT=THREE.RepeatWrapping; grain.repeat.set(5,3); grain.needsUpdate=true;
  const matte = (options={}) => { const {metalness, roughness, ...diffuse} = options; return new THREE.MeshLambertMaterial({bumpMap:grain,bumpScale:.008,...diffuse}); };

  function roundedShape(w,h,r,hole) {
    const s=new THREE.Shape(), x=-w/2, y=-h/2;
    s.moveTo(x+r,y); s.lineTo(x+w-r,y); s.quadraticCurveTo(x+w,y,x+w,y+r); s.lineTo(x+w,y+h-r); s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);
    s.lineTo(x+r,y+h); s.quadraticCurveTo(x,y+h,x,y+h-r); s.lineTo(x,y+r); s.quadraticCurveTo(x,y,x+r,y);
    if(hole) { const p=new THREE.Path(); p.absarc(hole.x,hole.y,hole.r,0,Math.PI*2,true); s.holes.push(p); }
    return s;
  }
  const metal=matte({color:0xc0c8cc,metalness:.32,roughness:.78,bumpScale:.008});
  function ring(radius,tube,x,y,z,rotationX=0,rotationY=0) {
    const mesh=new THREE.Mesh(new THREE.TorusGeometry(radius,tube,12,64),metal);
    mesh.position.set(x,y,z); mesh.rotation.set(rotationX,rotationY,0); object.add(mesh); return mesh;
  }
  function boardBody(w,h,depth,color,hole,bevel=.025) {
    const geometry=new THREE.ExtrudeGeometry(roundedShape(w,h,.11,hole),{depth,bevelEnabled:true,bevelSegments:3,steps:1,bevelSize:bevel,bevelThickness:bevel,curveSegments:16});
    geometry.translate(0,0,-depth/2);
    const material=matte({color});
    const mesh=new THREE.Mesh(geometry,material); object.add(mesh); return mesh;
  }
  if (name === 'light') {
    const w=3.08,h=2.05,d=.10,hole={x:-1.31,y:.80,r:.105};
    boardBody(w,h,d,0x072643,hole);
    // Printed lines are built as geometry from the two photographs.
    function printedGeometry(runs, back) {
      const positions=[], normals=[]; const z=back ? -d/2-.027 : d/2+.027;
      const px=w/450, py=h/300;
      function tri(a,b,c,nx,ny,nz){positions.push(...a,...b,...c);for(let i=0;i<3;i++)normals.push(nx,ny,nz);}
      for(const [start,row,length] of runs){
        if ((!back && start<32 && row<32) || (back && start>418 && row<32)) continue;
        // The metal part is modeled separately on the front of the board.
        if (!back && start>370 && start<414 && row>140 && row<210) continue;
        let x1=-w/2+start*px,x2=x1+length*px; if(back){const a=-x2;x2=-x1;x1=a;}
        const y1=h/2-(row+1)*py,y2=y1+py;
        const a=[x1,y1,z],b=[x2,y1,z],c=[x2,y2,z],e=[x1,y2,z];
        if(back){tri(a,c,b,0,0,-1);tri(a,e,c,0,0,-1);} else {tri(a,b,c,0,0,1);tri(a,c,e,0,0,1);}
      }
      const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));geo.setAttribute('normal',new THREE.Float32BufferAttribute(normals,3));
      return new THREE.Mesh(geo,matte({color:0x9bdcff,roughness:.9,bumpMap:null,bumpScale:0,side:THREE.DoubleSide}));
    }
    object.add(printedGeometry(window.LIGHT_ART[0],false),printedGeometry(window.LIGHT_ART[1],true));
    const component = new THREE.Group(); component.position.set(1.17,-.18,d/2+.035);
    const outline = new THREE.Mesh(new THREE.BoxGeometry(.27,.45,.025),matte({color:0xcadbe3,metalness:.1,roughness:.82}));
    const housing = new THREE.Mesh(new THREE.BoxGeometry(.21,.39,.07),matte({color:0xaab7bd,metalness:.2,roughness:.8}));
    housing.position.z=.045; component.add(outline,housing);
    for(const y of [-.14,.14]) { const end=new THREE.Mesh(new THREE.BoxGeometry(.17,.02,.005),metal);end.position.set(0,y,.082);component.add(end); }
    object.add(component);
    // Metallic eyelet, chain and spring ring are separate rounded meshes.
    ring(.112,.024,hole.x,hole.y,d/2+.035); ring(.112,.024,hole.x,hole.y,-d/2-.035);
    ring(.14,.034,hole.x,hole.y+.21,.02,Math.PI/2,.2);
    for(let i=0;i<3;i++) ring(.13,.034,hole.x,hole.y+.39+i*.21,.02,i%2?Math.PI/2:0,i%2?0:Math.PI/2).scale.set(.72,1.25,1);
    ring(.39,.065,hole.x,hole.y+1.36,.02); ring(.11,.035,hole.x,hole.y+.91,.02,Math.PI/2);
    object.position.y=-.55;
  } else {
    const {width:w,height:h}=board, d=name==='tree'?w/120:.09, bevel=name==='tree'?.01:.025;
    boardBody(w,h,d,name==='tree'?0x092751:0x102f40,undefined,bevel);
    const loader=new THREE.TextureLoader();
    function face(file, back) {
      pendingMaps++;const tex=loader.load(window.PCB_TEXTURES[file],()=>pendingMaps--);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
      if(name==='tree' && back){tex.wrapS=THREE.RepeatWrapping;tex.repeat.x=-1;tex.offset.x=1;}
      const mat=matte({map:tex});
      const mesh=new THREE.Mesh(new THREE.PlaneGeometry(w-.035,h-.035),mat);
      const surface=d/2+bevel+.001;
      mesh.position.z=back?-surface:surface; if(back)mesh.rotation.y=Math.PI; object.add(mesh); return tex;
    }
    const frontTexture=face(board.front,false);face(name==='tree'?board.front:board.back,true);
    if(name==='tree') {
      // GME-matched STL: local XY origin is PCB (30,1) mm and Z is 0–0.3 mm.
      const raw=atob(window.TREE_RELIEF_STL), bytes=new Uint8Array(raw.length);
      for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);
      const data=new DataView(bytes.buffer), count=data.getUint32(80,true);
      const vertices=new Float32Array(count*9), uv=new Float32Array(count*6);
      for(let i=0;i<count;i++) for(let j=0;j<3;j++) {
        const offset=84+i*50+12+j*12, x=data.getFloat32(offset,true)+30, y=data.getFloat32(offset+4,true)+1, z=data.getFloat32(offset+8,true);
        const v=i*9+j*3, t=i*6+j*2;
        vertices[v]=(x/120-.5)*w; vertices[v+1]=(y/55-.5)*h; vertices[v+2]=z*w/120;
        uv[t]=x/120; uv[t+1]=y/55;
      }
      const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.BufferAttribute(vertices,3));geometry.setAttribute('uv',new THREE.BufferAttribute(uv,2));geometry.computeVertexNormals();
      const material=matte({map:frontTexture,bumpScale:.009,side:THREE.DoubleSide});
      const surface=d/2+bevel+.0015;
      const front=new THREE.Mesh(geometry,material);front.position.z=surface;object.add(front);
      const back=new THREE.Mesh(geometry,material);back.scale.z=-1;back.position.z=-surface;object.add(back);
    }
  }
  function resize(){ const {width,height}=stage.getBoundingClientRect(); if(!width||!height)return; renderer.setSize(width,height,false); camera.aspect=width/height; camera.position.z=camera.aspect<.85?12:(name==='light'?10.2:9.4); camera.updateProjectionMatrix(); }
  new ResizeObserver(resize).observe(stage); resize();
  let fitted,cam;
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
 cam.position.multiplyScalar(diameter*3);cam.lookAt(0,0,0);renderer.render(scene,cam);if(!pendingMaps && !document.documentElement.dataset.drawn)document.documentElement.dataset.drawn='yes';
}
let dragX=null,until=0;
if(location.search.includes('desk')){
stage.style.touchAction='none';stage.style.cursor='grab';
stage.onpointerdown=e=>{dragX=e.clientX;stage.setPointerCapture(e.pointerId);stage.style.cursor='grabbing'};
stage.onpointermove=e=>{if(dragX!==null){object.rotation.y+=(e.clientX-dragX)*.014;dragX=e.clientX}}
stage.onlostpointercapture=()=>{dragX=null;until=performance.now()+900;stage.style.cursor='grab'}
}
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)'); let last=performance.now();
  function animate(now){ const dt=Math.min((now-last)/1000,.1);last=now; if(dragX===null&&now>until&&!reduced.matches)object.rotation.y-=dt*.22; renderDesk();requestAnimationFrame(animate); }
  requestAnimationFrame(animate);
})();




