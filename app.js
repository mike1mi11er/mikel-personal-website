const $ = id => document.getElementById(id);
const config = siteConfig;
document.title = config.name;
$('brand').innerHTML = `<span aria-hidden="true">${config.star}</span>${config.name}`;
$('name').textContent=config.name; $('subtitle').textContent=config.subtitle;
function renderDialog(dialog){$('title').textContent=dialog.title;$('text').textContent=dialog.text}
renderDialog(config.welcome);
function perform(action){
 if(action==='someday'||action==='fragments'){navigateWithTransition(action+'.html');return}
 if(action==='information'){navigateWithTransition('information.html');return}
 if(action==='works'){navigateWithTransition('works.html');return}
 if(action==='experience'){navigateWithTransition('experience.html');return}
 if(action==='diary'){navigateWithTransition('diary.html');return}
 if(action==='contact'){location.href=`mailto:${config.email}`;return}
 if(action==='copyEmail'){navigator.clipboard.writeText(config.email).then(()=>{$('feedback').textContent=config.copied},()=>{$('feedback').textContent=config.copyFailed});return}
 const next=config.dialogs[action]; if(!next)return;
 $('history').textContent=$('title').textContent+' '+$('text').textContent;
 renderDialog(next); $('feedback').textContent='';
}
config.buttons.forEach(item=>{const button=document.createElement('button');button.type='button';button.textContent=item.label;if(item.action==='copyEmail'){const icon=document.createElement('span');icon.className='copy-icon';icon.setAttribute('aria-hidden','true');button.append(icon)}button.addEventListener('click',()=>perform(item.action));$('buttons').append(button)});
$('brand').addEventListener('click',e=>{e.preventDefault();$('history').textContent='';renderDialog(config.welcome)});

// Keep greetings and temporary replies in the existing conversation.
;(() => {
  const portrait = document.querySelector('.portrait');
  const phrase = document.querySelector('.top-phrase');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const hour = new Date().getHours();
  let returning = false;
  try {
    returning = localStorage.getItem('mikel-visited') === 'yes';
    localStorage.setItem('mikel-visited', 'yes');
  } catch {}
  const greeting = returning ? 'Oh, you’re back.' :
    hour < 5 ? 'Still awake?' : hour < 12 ? 'Good morning.' :
    hour < 18 ? config.welcome.title : 'Good evening.';
  const home = { ...config.welcome, title: greeting };
  let reset, idle, lastTap = 0, taps = 0, line = 0;
  function restore() {
    clearTimeout(reset);
    renderDialog(home);
  }
  function reply(text) {
    clearTimeout(reset);
    $('text').textContent = text;
    reset = setTimeout(restore, 3600);
  }
  restore();
  $('brand').addEventListener('click', restore);
  const dream = document.createElement('span');
  dream.className = 'dream';
  dream.setAttribute('aria-hidden', 'true');
  dream.textContent = 'z ᶻ ᶻ';
  portrait.append(dream);
  function wake() {
    clearTimeout(idle);
    portrait.classList.remove('dozing');
    if (!document.hidden) idle = setTimeout(() => portrait.classList.add('dozing'), 45000);
  }
  for (const event of ['pointermove','pointerdown','keydown','scroll','visibilitychange']) {
    document.addEventListener(event, wake, {passive:true});
  }
  window.addEventListener('pageshow', wake);
  wake();

  const lines = ['Okay, now my glasses are crooked.', 'Careful, I’m made of wool.', 'You found my ticklish spot.'];
  portrait.querySelector('.say-hi').addEventListener('click', () => {
    const now = Date.now();
    taps = now - lastTap < 1200 ? taps + 1 : 1;
    lastTap = now;
    if (taps === 3) {
      reply(lines[line++ % lines.length]);
      taps = 0;
    } else reply(taps === 1 ? 'Oh, hi there!' : 'Wait…');
    if (!motion.matches) portraitSvg.animate([{rotate:'0deg'},{rotate:'2.5deg'},{rotate:'-1deg'},{rotate:'0deg'}],{duration:540,easing:'ease-out'});
  });

  phrase.addEventListener('click', () => {
    const page = document.querySelector('.page');
    page.querySelectorAll('.twinkle').forEach(star => star.remove());
    const box = phrase.getBoundingClientRect(), base = page.getBoundingClientRect();
    reply('You have my attention ✳');
    for (let i = 0; i < 13; i++) {
      const star = document.createElement('span');
      star.className = 'twinkle';
      star.setAttribute('aria-hidden','true');
      star.textContent = i % 3 ? '✦' : '✳';
      const x = box.left - base.left + box.width * (i + .5) / 13;
      star.style.cssText = 'left:'+x+'px;top:'+(box.bottom-base.top-5)+'px;font-size:'+(9+i%4*3)+'px';
      page.append(star);
      if (motion.matches) setTimeout(() => star.remove(), 1400);
      else {
        const dx = (i-6)*Math.min(20,innerWidth/150);
        star.animate([
          {opacity:0,transform:'scale(.2)'},
          {opacity:1,offset:.25},
          {opacity:0,transform:'translate('+dx+'px,'+(55+i%5*24)+'px) rotate(150deg) scale(.5)'}
        ],{duration:1500+i%4*180,delay:i*45,fill:'both'}).onfinish = () => star.remove();
      }
    }
  });
})();

(() => {
 const modal = document.querySelector('#tribute');
 const phrase = document.querySelector('.top-phrase');
 const authors = ['Ashish Vaswani','Noam Shazeer','Niki Parmar','Jakob Uszkoreit','Llion Jones','Aidan N. Gomez','Lukasz Kaiser','Illia Polosukhin'];
 modal.querySelector('svg').innerHTML = authors.map((name,i) => {
   const x = 10+i*43;
   return '<path d="M139 46 Q'+(139+x)/2+' '+(4+Math.abs(i-3)*3)+' '+x+' 46" fill="none" stroke="currentColor" opacity=".55" pathLength="1" stroke-dasharray="1"/><text x="'+x+'" y="51" text-anchor="middle" fill="currentColor" font-size="16"><title>'+name+'</title>✦</text>';
 }).join('');
 phrase.setAttribute('aria-haspopup','dialog');
 phrase.addEventListener('click', () => {
   phrase.disabled = true;
   setTimeout(() => {
     phrase.disabled = false;
     modal.showModal();
     modal.scrollTop = 0;
   }, matchMedia('(prefers-reduced-motion:reduce)').matches ? 0 : 520);
 });
 modal.querySelector('.dismiss').onclick = () => modal.close();
 modal.addEventListener('click', e => {
   const r = modal.getBoundingClientRect();
   if(e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) modal.close();
 });
 modal.onclose = () => phrase.focus({preventScroll:true});
})();
