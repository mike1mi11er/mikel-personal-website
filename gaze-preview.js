// Experimental textured gaze, masked to the original eye regions.
const gazeSvg = document.querySelector('svg.portrait-head');
if (gazeSvg) {
  const ns='http://www.w3.org/2000/svg';
  const eyeMask=document.createElementNS(ns,'mask');
  eyeMask.setAttribute('id','gazeMask'); eyeMask.setAttribute('maskUnits','userSpaceOnUse');
  eyeMask.setAttribute('x','0');eyeMask.setAttribute('y','0');eyeMask.setAttribute('width','772');eyeMask.setAttribute('height','941');
  eyeMask.innerHTML='<ellipse cx="239" cy="400" rx="45" ry="39" fill="url(#eyeFade)"/><ellipse cx="402" cy="432" rx="49" ry="39" fill="url(#eyeFade)"/>';
  gazeSvg.querySelector('defs').append(eyeMask);
  const gaze=document.createElementNS(ns,'image');
  gaze.setAttribute('href','portrait-gaze-candidate.png');gaze.setAttribute('width','772');gaze.setAttribute('height','941');gaze.setAttribute('mask','url(#gazeMask)');
  gaze.style.opacity='0';gaze.style.transition='opacity 0.45s ease';
  gazeSvg.insertBefore(gaze,gazeSvg.querySelector('.blink-closed'));
  if(matchMedia('(pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
    window.addEventListener('pointermove',e=>{gaze.style.opacity=e.clientX>innerWidth*0.55?'1':'0'}, {passive:true});
    document.addEventListener('pointerleave',()=>{gaze.style.opacity='0'});
  }
}
