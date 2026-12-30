const siteConfig = {
  name: 'Mikel', subtitle: '刘昱珂', star: '✳',
  nav: [{label:'About',action:'information'},{label:'Works',action:'works'},{label:'Notes',action:'diary'},{label:'Contact',action:'contact'}],
  contactLabel: 'Get in touch', email: 'mikelmiller113@gmail.com', emailLabel: 'Email me at mikelmiller113@gmail.com', copied: 'Email copied', copyFailed:'Copy failed — please select the email',
  welcome: {title:'Hello, nice to meet you.', text:'What would you like to know?'},
  buttons: [{label:'information',action:'information'},{label:'works',action:'works'},{label:'diary',action:'diary'},{label:'message board',action:'board'},{label:'Email me at mikelmiller113@gmail.com',action:'copyEmail'}],
  dialogs: {information:{title:'A little about me.',text:'Information coming soon.'},works:{title:'Selected works.',text:'Works coming soon.'},diary:{title:'Notes and moments.',text:'Diary coming soon.'},board:{title:'Leave a message.',text:'Message board coming soon.'}},
  portraitAlt:'A handmade wool character wearing round glasses and a green cardigan'
};

// Add real projects here: { title, category, description, image, url }.
siteConfig.workCategories = [
  {id:'all', label:'All works', description:'A little space for ideas, projects and things in progress.'},
  {id:'design', label:'Design', description:'Visual ideas, identities and experiments.'},
  {id:'digital', label:'Digital', description:'Interactive experiences and digital projects.'},
  {id:'pcb', label:'PCB', description:'A collection of circuit board designs.'},
  {id:'other', label:'More', description:'Other things I have made along the way.'}
];
siteConfig.works = [
  {title:'light',category:'pcb',description:'A little light to carry',image:'assets/pcb/light-0.jpg',url:'pcb/light.html'},
  {title:'tree',category:'pcb',description:'NTAG213 · Tree-inspired NFC ticket',image:'assets/pcb/tree-front.png',url:'pcb/tree.html'},
  {title:'tjcu',category:'pcb',description:'NTAG213 · TJCU swan card',image:'assets/pcb/tjcu-back.png',url:'pcb/tjcu.html'}
];

// Projects from the September–October portfolio document.
siteConfig.workCategories.splice(3, 0, {id:'research', label:'Research', description:'Research and experiments with data.'});
siteConfig.works.push(
  {title:'Campus Mini Program',category:'digital',description:'Classes, maps and packages',image:'assets/doc-projects/image1.png',url:'project.html?id=campus',type:'portrait',detail:'Import your timetable, switch weeks, search and pin places, and filter package pickup details.',images:['image1.png','image2.png','image3.png','image4.jpeg','image5.jpeg']},
  {title:'Emissions forecasting',category:'research',description:'Machine learning with limited data',image:'assets/doc-projects/image6.png',url:'project.html?id=research',detail:'I used Python to prepare a small dataset, create lagged and rolling features, split the data chronologically and compare several machine learning models with baselines.',images:['image6.png']},
  {title:'Study desk',category:'digital',description:'A space to focus',image:'assets/doc-projects/image7.png',url:'project.html?id=study',detail:'A study interface prototype with a to-do list, focus timer and ambient sounds.',images:['image7.png']},
  {title:'Interactive 3D flowers',category:'digital',description:'3D graphics and gestures',image:'assets/doc-projects/image8.jpg',url:'project.html?id=flower',detail:'An experiment in controlling a digital bloom with hand gestures.',images:['image8.jpg']},
  {title:'Mechanical design',category:'design',description:'3D modeling and visualization',image:'assets/doc-projects/image9.png',url:'project.html?id=model',detail:'A collection of mechanical parts I modeled in 3D.',images:['image9.png']},
  {title:'Desktop pet',category:'digital',description:'Character design and animation',image:'assets/doc-projects/image10.png',url:'project.html?id=pet',detail:'A little desktop companion and its moves.',images:['image10.png']},
  {title:'PCB designs',category:'pcb',description:'My circuit boards',image:'assets/doc-projects/image11.jpg',url:'project.html?id=board',detail:'An experiment in combining illustration with PCB fabrication.',images:['image11.jpg']},
  {title:'Personal budget tracker',category:'digital',description:'Income, expenses and bills',image:'assets/doc-projects/image12.png',url:'project.html?id=budget',type:'portrait',detail:'A budgeting website design with transaction history, summaries, budgets and bill imports.',images:['image12.png']}
);

// Portfolio refinements and project destinations.
siteConfig.workCategories = siteConfig.workCategories.filter(category => category.id !== 'all');
siteConfig.works = siteConfig.works.filter(work => !['Mechanical design', 'Personal budget tracker'].includes(work.title));
Object.assign(siteConfig.works.find(work => work.url === 'project.html?id=campus'), {title:'UbooK · Campus Mini Program', detail:'Import a timetable, switch weeks, pin campus locations and filter package pickup details. UbooK has a local demo mode and has been tested in WeChat on a physical device.', externalUrl:'https://github.com/mike1mi11er/UbooK', externalLabel:'View source code'});
Object.assign(siteConfig.works.find(work => work.url === 'project.html?id=research'), {detail:'I helped study emissions forecasting with a small dataset. I used Python to create lagged and rolling features and split the data chronologically. I also reviewed the literature, designed experiments and analyzed how XGBoost, LightGBM, CatBoost, SVR and TabPFN compared with baselines.'});
Object.assign(siteConfig.works.find(work => work.url === 'project.html?id=study'), {detail:'One desktop for tasks, a focus timer and ambient sounds. I wanted to see if putting them together would make it easier to settle in and study.'});
Object.assign(siteConfig.works.find(work => work.url === 'project.html?id=flower'), {detail:'A 3D flower responds to hand movements in real time. I wanted to see how it feels to reach into a digital scene.'});
Object.assign(siteConfig.works.find(work => work.url === 'project.html?id=pet'), {detail:'I drew expressions, poses and views from different angles to see what makes a little character feel like company on your desktop.'});
Object.assign(siteConfig.works.find(work => work.url === 'project.html?id=board'), {detail:'Physical circuit boards that bring illustration into the fabrication process.'});
siteConfig.works.push(
 {title:'TJCU campus guide',category:'digital',description:'Campus info and maps',image:'assets/doc-projects/image2.png',url:'project.html?id=guide',detail:'A mobile site for a campus guide card, with an introduction to campus, dining halls and map search. The pins come from a schematic map and still need to be checked on site.',images:['image2.png'],type:'portrait',externalUrl:'https://tjcu-guide.rth1.xyz/',externalLabel:'Open campus guide'},
 {title:'Christmas in Paris',category:'digital',description:'Interactive Three.js miniature',image:'assets/projects/paris-christmas.png',url:'project.html?id=paris',detail:'Spin and zoom around a snowy Paris street corner. Switch from day to night, watch the lights come on and click buildings to open photo letters.',images:['../projects/paris-christmas.png'],externalUrl:'assets/projects/paris-christmas.html',externalLabel:'Explore',creditUrl:'assets/projects/paris-credits.txt'}
);

// City miniatures share one category and their own project pages.
siteConfig.workCategories.splice(siteConfig.workCategories.findIndex(category => category.id === 'research'), 0, {id:'miniature',label:'Miniature',description:'A tiny city to wander through.'});
Object.assign(siteConfig.works.find(work => work.url === 'project.html?id=paris'), {title:'Christmas in Paris', category:'miniature'});
siteConfig.works.push({title:'Letters from Tianjin',category:'miniature',description:'Tianjin in Three.js',url:'project.html?id=tianjin',detail:'A miniature inspired by the Five Great Avenues and the Hai River, with golden plane trees, villas, a Ferris wheel and flowing water. Rotate, zoom, change the time of day or click a building or the wheel for a photo letter. I took some liberties with the skyline.',images:[],externalUrl:'assets/projects/tianjin.html',externalLabel:'Explore',creditUrl:'assets/projects/tianjin-credits.md'});

// Remove entries excluded from the portfolio and embed the Tianjin scene.
siteConfig.works = siteConfig.works.filter(work => !['project.html?id=guide','project.html?id=board'].includes(work.url));
Object.assign(siteConfig.works.find(work => work.url === 'project.html?id=tianjin'), {embed:'assets/projects/tianjin.html?preview=1'});

// Miniature display pages use the original interactive scenes.
siteConfig.works.find(w => w.url === 'project.html?id=paris').url = 'miniature.html?id=paris';
siteConfig.works.find(w => w.url === 'project.html?id=tianjin').url = 'miniature.html?id=tianjin';


siteConfig.works.push({title:'Bubble Lab',category:'research',description:'Microbubble and nanobubble generator · 3D model',url:'micro/index.html'});

siteConfig.works = siteConfig.works.filter(work => work.url !== 'project.html?id=research');
siteConfig.works.find(work => work.url === 'micro/index.html').preview = 'micro/preview.html';

siteConfig.works.push({"title":"Healthy Eating Agent for Xiaohongshu","category":"digital","description":"One food question, five illustrations and a short explainer","image":"/media/xiaohongshu-cover.png","url":"project.html?id=xiaohongshu","type":"portrait","detail":"Start with a question like “What should I pack for lunch?” A Codex agent checks guidelines and studies, then drafts a cover, four illustrated pages, a title and a caption. You can trace each page to its sources and revise it without changing the others.","images":[],"galleryUrls":["/media/xiaohongshu-cover.png","/media/xiaohongshu-content.png"]});

siteConfig.works.unshift({title:'Floppy Ears',category:'design',description:'Needle-felted character',url:'https://ubook-d4gh9iup82fa06eae-1522777626.tcloudbaseapp.com/腾讯云静态网站预览/rabbit/index.html?v=2',preview:'https://ubook-d4gh9iup82fa06eae-1522777626.tcloudbaseapp.com/腾讯云静态网站预览/rabbit/index.html?preview=1&v=2'});

Object.assign(siteConfig.works.find(work => work.title === 'Floppy Ears'), {url:'/rabbit/design.html',preview:'/rabbit/design.html?preview=1'});

siteConfig.works.find(work => work.title === 'Floppy Ears').preview += '&v=2';
siteConfig.works.unshift({title:'Four Talismans',category:'design',description:'Blender · Double-sided 3D talismans',preview:'/talisman.html?preview',url:'project.html?id=talisman',detail:'Cinnabar, Golden Thunder, Ink Crane and Flame Sword. Four paper talismans ripple in the breeze. Flip them over and the inscriptions still glow.',images:[]});
siteConfig.works.unshift({title:'Bloom at Your Fingertips',category:'design',description:'Blender · Cherry blossom branch',preview:'/sakura.html?preview',url:'project.html?id=sakura',detail:'110 pale purple blossoms climb a bare branch all the way to the tip.',images:[]});

siteConfig.works.unshift({title:'reciteHub',category:'digital',description:'Cat Desk · English flashcards',image:'/media/recitehub.jpg',url:'https://mikel-recitehub.pages.dev/',codebase:'https://github.com/mike1mi11er/reciteHub'});

siteConfig.works.unshift({title:'Orbit',category:'digital',description:'Founder OS · Tasks, meetings and daily briefs',image:'/media/orbit.png',url:'project.html?id=orbit',detail:'Orbit brings tasks from emails, screenshots and quick notes into one workspace. Founders can see who owns each task, spot conflicting meetings and share a daily brief with their team.',images:[],galleryUrls:['/media/orbit.png'],externalLabel:'Try it online',externalUrl:'https://orbit-founder-desk.pages.dev/'});
siteConfig.works.unshift({title:'Relay',category:'digital',description:'Bilingual email agent · Track changes and draft replies',image:'/media/relay.png',url:'project.html?id=relay',detail:'A partner agrees to host 24 people. Two days later, they put the visit on hold. Relay groups emails by organization and topic, flags the sentence that changed the plan and drafts replies in English and Chinese for you to review and send.',images:[],galleryUrls:['/media/relay.png'],externalLabel:'Try it online',externalUrl:'https://mikel-agent-lab.pages.dev/',codebase:'https://github.com/mike1mi11er/Relay'});

const workSources = {
 talisman:'mikel-personal-website/tree/sites/mikel-mimi.pages.dev/talismans',sakura:'finger-bloom-blender',campus:'UbooK',study:'mikel-study-desk',
 flower:'bloom',paris:'paris-miniature',tianjin:'tianjin-autumn-miniature',
 xiaohongshu:'xiaohongshu-health-post',pet:'mira-desktop-pet',
 design:'curly-ear-rabbit',index:'micro-nano-bubble',
 light:'/codebase/light.zip',tree:'/codebase/tree.zip',tjcu:'/codebase/tjcu.zip'
};
for(const item of siteConfig.works){
 const page=new URL(item.url,location.origin);
 const key=page.searchParams.get('id') || page.pathname.split('/').pop().replace('.html','');
 const source=workSources[key];
 if(source) item.codebase=source.startsWith('/')?source:'https://github.com/mike1mi11er/'+source;
}
function sourceLink(item){
 const a=document.createElement('a');
 a.href=item.codebase;
 a.textContent='Codebase';
 if(item.codebase.startsWith('/')){
   a.download='';
   a.title=item.category==='digital'?'Download pet settings and sprite sheet (ZIP)':'Download viewer source and models (ZIP)';
   a.textContent+=' ↓';
 }else{a.target='_blank';a.rel='noopener noreferrer';a.title='GitHub · '+item.title}
 a.setAttribute('aria-label',item.title+' · '+a.title);
 return a;
}
