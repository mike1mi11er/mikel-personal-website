const portraitHead = document.querySelector('.portrait-head');
const portraitSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
portraitSvg.setAttribute('viewBox', '0 0 772 941');
portraitSvg.setAttribute('preserveAspectRatio', matchMedia('(max-width:700px)').matches ? 'xMidYMax meet' : 'xMidYMax slice');
portraitSvg.classList.add('portrait-head');
portraitSvg.setAttribute('aria-hidden','true');
portraitSvg.innerHTML = '<defs><radialGradient id="eyeFade"><stop offset="75%" stop-color="white"/><stop offset="100%" stop-color="black"/></radialGradient><mask id="eyeMask" maskUnits="userSpaceOnUse" x="0" y="0" width="772" height="941"><ellipse cx="239" cy="400" rx="53" ry="56" fill="url(#eyeFade)"/><ellipse cx="402" cy="432" rx="58" ry="55" fill="url(#eyeFade)"/></mask></defs><image href="portrait.jpg" width="772" height="941"/><image href="portrait-blink.png" width="772" height="941" mask="url(#eyeMask)" class="blink-closed"/>';
portraitHead.replaceWith(portraitSvg);
matchMedia('(max-width:700px)').addEventListener('change', e => portraitSvg.setAttribute('preserveAspectRatio',e.matches ? 'xMidYMax meet' : 'xMidYMax slice'));

if (matchMedia('(pointer:fine)').matches && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
  const portrait = document.querySelector('.portrait');
  window.addEventListener('pointermove', event => {
    const position = Math.max(-1, Math.min(1, event.clientX / window.innerWidth * 2 - 1));
    portrait.style.setProperty('--head-follow', (position * 1.2).toFixed(2) + 'deg');
  }, {passive:true});
  document.addEventListener('pointerleave', () => portrait.style.setProperty('--head-follow', '0deg'));
}

