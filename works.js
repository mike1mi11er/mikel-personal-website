const menu = document.getElementById('works-menu');
const grid = document.getElementById('works-grid');
const categories = siteConfig.workCategories || [];
const works = siteConfig.works || [];
function showCategory(id) {
  const category = categories.find(item => item.id === id) || categories[0];
  if (!category) return;
  document.getElementById('category-label').textContent = category.eyebrow || 'THE COLLECTION';
  document.getElementById('category-title').replaceChildren(document.createTextNode(category.label), Object.assign(document.createElement('span'), {textContent: '.'}));
  document.getElementById('category-description').textContent = category.description;
  menu.querySelectorAll('button').forEach(button => { const active = button.dataset.id === category.id; button.classList.toggle('active', active); button.setAttribute('aria-pressed', String(active)); });
  const visible = works.filter(work => work.category === category.id);
  grid.replaceChildren();
  if (!visible.length) {
    const empty = document.createElement('div'); empty.className = 'works-empty';
    const symbol = document.createElement('span'); symbol.className = 'empty-symbol'; symbol.setAttribute('aria-hidden', 'true'); symbol.textContent = '✳';
    const title = document.createElement('h3'); title.textContent = 'Something is taking shape.';
    const text = document.createElement('p'); text.textContent = 'Works coming soon. Thanks for stopping by.';
    empty.append(symbol, title, text); grid.append(empty); return;
  }
  visible.forEach(work => {
    const card = document.createElement('article'); card.className = 'work-card';
    const url=work.url.replace('micro/index.html','micro/').replace('.html','');
    const main=document.createElement(work.embed?'div':'a');
    if(!work.embed) main.href=url;
    main.className='work-main';
    const visual = document.createElement('div'); visual.className = 'work-visual'; if (work.url === 'project.html?id=research') visual.hidden = true;
    if (work.preview) { const frame=document.createElement('iframe'); frame.src=work.preview.replace('.html',''); frame.title=work.title+'Model preview'; frame.loading='lazy'; frame.setAttribute('tabindex','-1'); frame.setAttribute('aria-hidden','true'); frame.style.cssText='width:100%;height:100%;border:0;pointer-events:none;display:block'; visual.append(frame); }
    else if (work.embed) { const frame = document.createElement('iframe'); frame.src = work.embed; frame.title = work.title + 'Interactive scene'; frame.loading = 'lazy'; visual.classList.add('embedded-visual'); visual.append(frame); }
    else if (work.image) { const image = document.createElement('img'); image.loading='lazy'; image.decoding='async'; if (work.image.startsWith("https://")) image.src = work.image; else if (typeof setAssetImage === "function") setAssetImage(image, work.image); else image.src = work.image; image.alt = work.title; if (work.type === 'portrait') visual.classList.add('portrait-visual'); visual.append(image); }
    else { const mark = document.createElement('span'); mark.textContent = '✳'; visual.append(mark); }
    const info = document.createElement('div'); info.className = 'work-info';
    const title = document.createElement('h3'); title.textContent = work.title;
    const description = document.createElement('p'); description.textContent = work.description || '';
    info.append(title, description); main.append(visual, info);
    const actions=document.createElement('div'); actions.className='work-actions';
    const page=document.createElement('a'); page.href=url; page.textContent='Project';
    page.setAttribute('aria-label',work.title+' · Project');
    if(work.codebase) actions.append(sourceLink(work));
    actions.append(page);
    card.append(main,actions); grid.append(card);
  });
}
categories.forEach(category => {
  const button = document.createElement('button'); button.type = 'button'; button.dataset.id = category.id;
  const label = document.createElement('span'); label.textContent = category.label;
  const arrow = document.createElement('span'); arrow.textContent = ['pcb','miniature'].includes(category.id) ? '⌄' : '↗'; arrow.setAttribute('aria-hidden', 'true'); button.append(label, arrow);
  if (['pcb','miniature'].includes(category.id)) {
    const group = document.createElement('div'); group.className = 'pcb-menu';
    const children = document.createElement('div'); children.className = 'pcb-submenu'; children.id = category.id + '-submenu'; group.dataset.category = category.id;
    button.setAttribute('aria-expanded', 'false'); button.setAttribute('aria-controls', children.id);
    works.filter(work => work.category === category.id).forEach(work => { const link=document.createElement('a'); link.href=work.url.replace(".html",""); link.textContent=work.title; children.append(link); });
    const updateExpanded = () => button.setAttribute('aria-expanded', String(group.classList.contains('is-open') || (window.matchMedia('(hover: hover)').matches && group.matches(':hover'))));
    button.addEventListener('click', () => { showCategory(category.id); group.classList.toggle('is-open'); updateExpanded(); });
    group.addEventListener('mouseenter', updateExpanded);
    group.addEventListener('mouseleave', updateExpanded);
    group.addEventListener('keydown', event => { if (event.key === 'Escape') { group.classList.remove('is-open'); updateExpanded(); button.focus(); } });
    group.append(button, children); menu.append(group);
  } else { button.addEventListener('click', () => showCategory(category.id)); menu.append(button); }
});

const requestedCategory = new URLSearchParams(location.search).get('category');
if (requestedCategory && categories.some(item => item.id === requestedCategory)) showCategory(requestedCategory);
if (['pcb','miniature'].includes(requestedCategory)) {
  const group=menu.querySelector(`.pcb-menu[data-category="${requestedCategory}"]`); group.classList.add('is-open'); group.querySelector('button').setAttribute('aria-expanded','true');
}







if (!categories.some(item=>item.id===requestedCategory)) showCategory('design');
