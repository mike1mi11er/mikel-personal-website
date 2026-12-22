(() => {
  // Cross-document view transitions handle navigation where supported. Other
  // browsers navigate immediately and use the destination's entrance motion.
  window.navigateWithTransition = url => { window.location.href = url; };
})();

if(!document.querySelector("script[src*=site-return]")){
(() => {
  if (self !== top) return;
  const root = new URL('/', location.href);
  const raw = decodeURIComponent(location.pathname.slice(root.pathname.length));
  const path = !raw || raw.endsWith('/') ? raw + 'index.html' : /\.html$/.test(raw) ? raw : raw + '.html';
  const home = !path || path === 'index.html';
  function mount() {
    if (document.getElementById('site-return')) return;
    const parents = {
      'age-18.html':'experience.html',
      'micro/index.html':'works.html?category=research',
      'micro/preview.html':'micro/index.html',
      'assets/projects/paris-christmas.html':'miniature.html?id=paris',
      'assets/projects/tianjin.html':'miniature.html?id=tianjin',
      '小红书作品预览.html':'works.html'
    };
    let parent = parents[path] || 'index.html';
    if (path.startsWith('pcb/')) parent = 'works.html?category=pcb';
    if (path.startsWith('rabbit/')) parent = 'works.html?category=design';
    if (/^micro\/v\d+\.html$/.test(path)) parent = 'micro/index.html';
    if (path === 'miniature.html') parent = 'works.html?category=miniature';
    if (path === 'project.html') parent = document.querySelector('#back')?.href || 'works.html';
    const host = document.createElement('div');
    host.id = 'site-return';
    const shadow = host.attachShadow({mode:'open'});
    shadow.innerHTML = `<style>
      :host{all:initial;position:fixed;z-index:9999;bottom:max(18px,env(safe-area-inset-bottom));left:max(18px,env(safe-area-inset-left))}
      a,button{box-sizing:border-box;display:flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:50%;border:1px solid #fff5;color:#fff;background:#68001e94;backdrop-filter:blur(14px);box-shadow:0 4px 18px #34001029;cursor:pointer;transition:background .2s}
      :is(a,button):hover{background:#92002d}
      :focus-visible{outline:2px solid white;outline-offset:3px}
      button:disabled{opacity:.42;cursor:default}
      @media(max-width:700px){:host{left:8px;bottom:max(10px,env(safe-area-inset-bottom))}}
    </style>`;
    const control = document.createElement(home ? 'button' : 'a');
    control.title = home ? '返回上一页' : '退回上一级';
    control.setAttribute('aria-label',control.title);
    control.innerHTML = '<svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12H4m7-7-7 7 7 7"/></svg>';
    if (home) {
      control.disabled = history.length < 2;
      control.onclick = () => history.back();
    } else control.href = new URL(parent,root);
    shadow.append(control);
    document.body.append(host);
  }
  document.addEventListener('DOMContentLoaded',mount,{once:true});
})();

}
