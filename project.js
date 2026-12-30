const projectId = new URLSearchParams(location.search).get('id');
const work = siteConfig.works.find(item => item.url === `project.html?id=${projectId}`);
if (work) {
 document.title = `${work.title} — Mikel`;
 document.getElementById('title').textContent = work.title;
 document.getElementById('subtitle').textContent = work.description;
 document.getElementById('description').textContent = work.detail;
 document.getElementById('category').textContent = `${work.category.toUpperCase()} / SELECTED WORKS`;
 document.getElementById('back').href = work.category === 'pcb' ? 'works?category=pcb' : `works?category=${encodeURIComponent(work.category)}`;
 if (work.externalUrl && projectId !== 'campus') { const link=document.createElement('a'); link.className='project-link'; link.href=work.externalUrl; link.textContent=work.externalLabel + ' ↗'; if (/^https?:/.test(work.externalUrl)) { link.target='_blank'; link.rel='noopener noreferrer'; } document.getElementById('description').after(link); }
 if (work.creditUrl) { const credits=document.createElement('a'); credits.href=work.creditUrl; credits.className='project-credits'; credits.textContent='Image credits'; document.getElementById('description').after(credits); }
 const gallery = document.getElementById('gallery');
 if (work.type === 'portrait') gallery.classList.add('portrait-gallery');
 work.images.forEach((file, index) => { const figure=document.createElement('figure'); const img=document.createElement('img'); setAssetImage(img,`assets/doc-projects/${file}`); img.alt=`${work.title}, image ${index + 1}`; img.loading='lazy'; figure.append(img); gallery.append(figure); });
} else { document.getElementById('title').textContent = 'Project not found'; document.getElementById('description').textContent = 'Head back to Works to see the other projects.'; }



if (work && work.galleryUrls) {
  for (const [index, url] of work.galleryUrls.entries()) {
    const figure = document.createElement('figure');
    const image = document.createElement('img');
    image.src = url;
    image.alt = work.title + (index === 0 ? ' cover' : ' gallery image');
    figure.append(image);
    document.getElementById('gallery').append(figure);
  }
}
if (projectId === 'sakura') {
  const button = document.createElement('button');
  button.className = 'project-link';
  button.style.cssText = 'cursor:pointer;background:transparent;border:0;padding:0';
  const label = 'Download Sakura3D.blend ↓  33.8 MB';
  button.textContent = label;
  document.getElementById('description').after(button);
  button.onclick = async () => {
    button.disabled = true;
    button.textContent = 'Preparing download…';
    try {
      const parts = await Promise.all([1,2].map(async n => {
        const r = await fetch('/sakura-'+n+'.bin');
        if (!r.ok) throw Error();
        return r.blob();
      }));
      const file = new Blob(parts,{type:'application/octet-stream'});
      if (file.size !== 35390962) throw Error();
      const a = document.createElement('a');
      a.download = 'Sakura3D.blend';
      a.href = URL.createObjectURL(file);
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(()=>URL.revokeObjectURL(a.href),60000);
      button.textContent = label;
    } catch {button.textContent = 'Download failed. Tap to retry.';}
    finally {button.disabled = false;}
  };
}
if(projectId==='talisman'){
 for(const [file,title] of [['Double','Static model'],['Double_Rig','Animated model']]){
 const a=document.createElement('a');a.className='project-link';a.href='/talismans/'+file+'.blend';a.download=file+'.blend';a.textContent=title+' .blend ↓';a.style.marginRight='16px';document.querySelector('#description').parentElement.append(a)
 }}
if(projectId==='sakura'||projectId==='talisman'){
 const content=document.querySelector('.project-content');
 const frame=document.createElement('iframe');
 frame.src='/'+projectId;
 frame.title=work.title+' · Interactive 3D model';
 const copy=document.createElement('div');
 copy.append(...content.children);
 content.replaceChildren(copy,frame);
 content.classList.add('sakura');
 document.querySelector('#gallery').remove();
 const style=document.createElement('style');
 style.textContent=`
 .project-content.sakura{display:grid;grid-template-columns:32% 1fr;align-items:center;gap:4%;max-width:1450px;margin:5vh auto}
 .sakura iframe{border:0;width:100%;height:72svh;border-radius:32px;background:linear-gradient(140deg,#ffffff29,#ffffff09 60%,#ffffff1c);box-shadow:inset 0 1px 1px #ffffff60}
 .sakura h1{font-size:clamp(38px,6vw,90px);line-height:1.1;letter-spacing:-.05em;margin:20px 0}
 .sakura .project-description{margin:16px 0;font-size:15px}
 .sakura button.project-link{color:white;font-size:13px;margin:14px 0}
 @media(max-width:800px){.project-content.sakura{display:flex;flex-direction:column;align-items:stretch;margin:24px auto;gap:16px}.sakura iframe{height:52svh}.sakura h1{margin:8px 0}.sakura p,.sakura button.project-link{margin:6px 0}.sakura .project-description{display:none}.project-page:has(.sakura) .project-shell{padding-top:20px}}
 `;
 document.head.append(style);
}

if(work?.codebase){
 const link=sourceLink(work);
 link.className='project-link';
 link.style.cssText='display:block;width:fit-content;margin:12px 0';
 document.getElementById('description').after(link);
}
