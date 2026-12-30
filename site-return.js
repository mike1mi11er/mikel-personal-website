(() => {
  if (self !== top) return;
  const page = location.pathname.replace(/^\/|\.html$/g,'') || 'index';
  const home = page === 'index';
  const header = document.querySelector('a.info-back,a.back-link,a#back,header a.back,header a:first-child');
  const style = document.createElement('style');
  style.textContent = `
    html body :is(a,button).mikel-arrow.mikel-arrow {
      box-sizing:border-box!important; display:inline-flex!important; align-items:center!important; justify-content:center!important;
      width:44px!important; height:44px!important; min-width:44px!important; flex:0 0 auto!important; padding:0!important;
      color:#fffaf5!important; background:none!important;
      border:0!important; border-radius:0!important; text-decoration:none!important;
      box-shadow:none!important;
      backdrop-filter:none!important; -webkit-backdrop-filter:none!important; cursor:pointer; vertical-align:middle;
      transition:filter .18s,translate .18s!important;
    }
    html body svg.mikel-glyph{position:static!important;display:inline-block!important;width:22px!important;height:22px!important;vertical-align:middle;pointer-events:none;background:none!important;border:0!important;box-shadow:none!important;flex:none}
    html body .mikel-arrow > svg{position:static!important;display:block;width:22px!important;height:22px!important;transform:none!important;margin:0!important;pointer-events:none;animation:none!important}
    .mikel-arrow::before,.mikel-arrow::after{content:none!important}
    .mikel-arrow:focus-visible{outline:2px solid #fff;outline-offset:4px}
    .mikel-arrow:disabled{opacity:.54;cursor:default!important}
    @media(hover:hover){.mikel-arrow:not(:disabled):hover{filter:brightness(1.18);translate:0 -2px}}
    .mikel-arrow:not(:disabled):active{translate:0 2px}
    #site-return{position:fixed;z-index:9999;bottom:max(20px,env(safe-area-inset-bottom));left:max(18px,env(safe-area-inset-left))}
    #site-return[hidden]{display:none!important}
    @media(max-width:700px){#site-return{left:max(12px,env(safe-area-inset-left));bottom:max(14px,env(safe-area-inset-bottom))}}
    @media(prefers-reduced-motion:reduce){html body :is(a,button).mikel-arrow.mikel-arrow{transition:none!important;translate:none}}
  `;
  document.head.append(style);
  function arrow(el,label,right=false){
    el.classList.add('mikel-arrow');
    el.title=label;
    el.setAttribute('aria-label',label);
    el.replaceChildren(icon(right?'→':'←'));
  }
  const directions={'←':0,'→':180,'↑':90,'↓':-90,'↗':135,'⌄':-90};
  function icon(symbol){
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('class','mikel-glyph');
    svg.setAttribute('aria-hidden','true');
    svg.setAttribute('viewBox','0 0 24 24');
    svg.innerHTML='<path d="M20 12H4m7-7-7 7 7 7" transform="rotate('+directions[symbol]+' 12 12)" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>';
    return svg;
  }
  function inlineArrows(root){
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
    const nodes=[];
    while(walker.nextNode()){
      const node=walker.currentNode;
      if(/[←→↑↓↗⌄]/.test(node.data)&&!node.parentElement.closest('script,style,textarea,svg,[contenteditable],.mikel-arrow'))nodes.push(node);
    }
    for(const node of nodes)node.replaceWith(...node.data.split(/([←→↑↓↗⌄])/).map(part=>Object.hasOwn(directions,part)?icon(part):part));
  }
  inlineArrows(document.body);
  for(const target of document.querySelectorAll('#story span,.sakura button.project-link')){
    new MutationObserver(()=>inlineArrows(target)).observe(target,{childList:true});
  }
  if(home)return;

  if(page==='diary'||page==='fragments'){
    const diary=page==='diary';
    arrow(document.querySelector(diary?'#previous':'#prev'),diary?'Previous':'Previous photo');
    arrow(document.querySelector('#next'),diary?'Next':'Next photo',true);
  }
  const host=document.createElement('div');
  host.id='site-return';
  const control=document.createElement('a');
  let label;
  if(header){
    label=header.getAttribute('aria-label')||header.textContent.replace('←','').trim()||'Go back';
    arrow(header,label);
    control.href=header.href;
    host.hidden=true;
    new IntersectionObserver(([entry])=>{host.hidden=entry.isIntersecting}).observe(header);
  } else {
    const parents={'micro/preview':'/micro/','assets/projects/paris-christmas':'/miniature?id=paris','assets/projects/tianjin':'/miniature?id=tianjin','sakura':'/project?id=sakura'};
    control.href=parents[page]||'/';
    label='Go back';
  }
  arrow(control,label);
  host.append(control);
  document.body.append(host);
})();

