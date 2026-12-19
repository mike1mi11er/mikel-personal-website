const $ = id => document.getElementById(id);
const config = siteConfig;
document.title = config.name;
$('brand').innerHTML = `<span aria-hidden="true">${config.star}</span>${config.name}`;
$('name').textContent=config.name; $('subtitle').textContent=config.subtitle;
function renderDialog(dialog){$('title').textContent=dialog.title;$('text').textContent=dialog.text}
renderDialog(config.welcome);
function perform(action){
 if(action==='information'){navigateWithTransition('information.html');return}
 if(action==='works'){navigateWithTransition('works.html');return}
 if(action==='board'){navigateWithTransition('board.html');return}
 if(action==='diary'){navigateWithTransition('diary.html');return}
 if(action==='contact'){location.href=`mailto:${config.email}`;return}
 if(action==='copyEmail'){navigator.clipboard.writeText(config.email).then(()=>{$('feedback').textContent=config.copied},()=>{$('feedback').textContent=config.copyFailed});return}
 const next=config.dialogs[action]; if(!next)return;
 $('history').textContent=$('title').textContent+' '+$('text').textContent;
 renderDialog(next); $('feedback').textContent='';
}
config.buttons.forEach(item=>{const button=document.createElement('button');button.type='button';button.textContent=item.label;if(item.action==='copyEmail'){const icon=document.createElement('span');icon.className='copy-icon';icon.setAttribute('aria-hidden','true');button.append(icon)}button.addEventListener('click',()=>perform(item.action));$('buttons').append(button)});
$('brand').addEventListener('click',e=>{e.preventDefault();$('history').textContent='';renderDialog(config.welcome)});






