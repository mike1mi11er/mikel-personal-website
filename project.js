const projectId = new URLSearchParams(location.search).get('id');
const work = siteConfig.works.find(item => item.url === `project.html?id=${projectId}`);
if (work) {
 document.title = `${work.title} — Mikel`;
 document.getElementById('title').textContent = work.title;
 document.getElementById('subtitle').textContent = work.description;
 document.getElementById('description').textContent = work.detail;
 document.getElementById('category').textContent = `${work.category.toUpperCase()} / SELECTED WORKS`;
 document.getElementById('back').href = work.category === 'pcb' ? 'works.html?category=pcb' : `works.html?category=${encodeURIComponent(work.category)}`;
 if (work.externalUrl && projectId !== 'campus') { const link=document.createElement('a'); link.className='project-link'; link.href=work.externalUrl; link.textContent=work.externalLabel + ' ↗'; if (/^https?:/.test(work.externalUrl)) { link.target='_blank'; link.rel='noopener noreferrer'; } document.getElementById('description').after(link); }
 if (work.creditUrl) { const credits=document.createElement('a'); credits.href=work.creditUrl; credits.className='project-credits'; credits.textContent='图片与素材说明'; document.getElementById('description').after(credits); }
 const gallery = document.getElementById('gallery');
 if (work.type === 'portrait') gallery.classList.add('portrait-gallery');
 work.images.forEach((file, index) => { const figure=document.createElement('figure'); const img=document.createElement('img'); setAssetImage(img,`assets/doc-projects/${file}`); img.alt=`${work.title}，图片 ${index + 1}`; img.loading='lazy'; figure.append(img); gallery.append(figure); });
} else { document.getElementById('title').textContent = '未找到这个作品'; document.getElementById('description').textContent = '请返回 Works 查看其他作品。'; }



if (work && work.galleryUrls) {
  for (const [index, url] of work.galleryUrls.entries()) {
    const figure = document.createElement('figure');
    const image = document.createElement('img');
    image.src = url;
    image.alt = work.title + (index === 0 ? '，封面' : '，内容图');
    figure.append(image);
    document.getElementById('gallery').append(figure);
  }
}
