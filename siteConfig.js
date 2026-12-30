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
  {title:'校园服务小程序',category:'digital',description:'课表、校园地图与快递',image:'assets/doc-projects/image1.png',url:'project.html?id=campus',type:'portrait',detail:'校园服务页面，包含课表导入与周次切换、地点搜索与标注，以及快递取件信息和筛选入口。',images:['image1.png','image2.png','image3.png','image4.jpeg','image5.jpeg']},
  {title:'污染物排放预测',category:'research',description:'小样本数据与机器学习',image:'assets/doc-projects/image6.png',url:'project.html?id=research',detail:'参与污染物排放预测研究：使用 Python 整理小样本数据，构造历史滞后和滚动统计特征，按时间顺序设计训练与验证，并对比基线方法及多种机器学习模型。',images:['image6.png']},
  {title:'桌面自习室',category:'digital',description:'专注与学习界面',image:'assets/doc-projects/image7.png',url:'project.html?id=study',detail:'围绕学习场景制作的界面原型，包含待办、专注计时与环境音。',images:['image7.png']},
  {title:'3D 花朵交互',category:'digital',description:'三维视觉与手势交互',image:'assets/doc-projects/image8.jpg',url:'project.html?id=flower',detail:'以三维花朵为主题的交互界面，探索通过手势控制的视觉体验。',images:['image8.jpg']},
  {title:'机械结构建模',category:'design',description:'三维建模与展示',image:'assets/doc-projects/image9.png',url:'project.html?id=model',detail:'机械结构三维建模与模型展示实践。',images:['image9.png']},
  {title:'桌宠设计',category:'digital',description:'角色与动作设计',image:'assets/doc-projects/image10.png',url:'project.html?id=pet',detail:'桌面角色的形象与动作展示。',images:['image10.png']},
  {title:'PCB 创作',category:'pcb',description:'个人电路板作品',image:'assets/doc-projects/image11.jpg',url:'project.html?id=board',detail:'个人 PCB 制作实践，结合图案与电路板工艺。',images:['image11.jpg']},
  {title:'个人记账本',category:'digital',description:'收支与账单管理界面',image:'assets/doc-projects/image12.png',url:'project.html?id=budget',type:'portrait',detail:'个人记账网站的页面设计，包含收支明细、统计、预算及账单导入入口。',images:['image12.png']}
);

// Portfolio refinements and project destinations.
siteConfig.workCategories = siteConfig.workCategories.filter(category => category.id !== 'all');
siteConfig.works = siteConfig.works.filter(work => !['机械结构建模', '个人记账本'].includes(work.title));
Object.assign(siteConfig.works.find(work => work.url === 'project.html?id=campus'), {title:'UbooK 校园服务小程序', detail:'围绕校园生活设计的小程序，包含课表导入与周次切换、校园地点搜索和标注，以及快递取件信息展示与筛选。项目支持本地体验模式，已在微信小程序真机环境中测试。', externalUrl:'https://github.com/mike1mi11er/UbooK', externalLabel:'查看项目源码'});
Object.assign(siteConfig.works.find(work => work.url === 'project.html?id=research'), {detail:'参与污染物排放预测研究，使用 Python 整理小样本数据，构造历史滞后与滚动统计特征，并按时间顺序划分训练与验证。工作包括文献调研、实验方案设计、基线与 XGBoost、LightGBM、CatBoost、SVR、TabPFN 等模型的对比，以及预测结果分析。'});
Object.assign(siteConfig.works.find(work => work.url === 'project.html?id=study'), {detail:'为学习与专注场景设计的桌面界面原型，将待办事项、专注计时和环境音组合在同一空间，探索更沉浸的学习体验。'});
Object.assign(siteConfig.works.find(work => work.url === 'project.html?id=flower'), {detail:'以三维花朵为视觉中心的交互作品，结合实时手势与三维场景，探索身体动作与数字画面之间的互动。'});
Object.assign(siteConfig.works.find(work => work.url === 'project.html?id=pet'), {detail:'桌面角色形象及动作设计，以不同表情、姿态和方向组织角色素材，探索角色在桌面场景中的陪伴感。'});
Object.assign(siteConfig.works.find(work => work.url === 'project.html?id=board'), {detail:'个人 PCB 实物创作，将图案设计与电路板工艺结合，探索电子作品的视觉表达。'});
siteConfig.works.push(
 {title:'天商校园导览',category:'digital',description:'校园信息与地图',image:'assets/doc-projects/image2.png',url:'project.html?id=guide',detail:'为校园导览卡设计的移动端网页，整合校园概况、食堂信息和校园地图搜索。地图上的标记依据示意图整理，具体位置仍需进一步核实。',images:['image2.png'],type:'portrait',externalUrl:'https://tjcu-guide.rth1.xyz/',externalLabel:'访问校园导览'},
 {title:'巴黎圣诞街景',category:'digital',description:'Three.js 互动微缩场景',image:'assets/projects/paris-christmas.png',url:'project.html?id=paris',detail:'以巴黎街角为主题的三维互动场景，包含昼夜切换、雪景、灯光和照片来信。可拖动旋转、缩放视角，点击建筑探索场景。',images:['../projects/paris-christmas.png'],externalUrl:'assets/projects/paris-christmas.html',externalLabel:'打开互动作品',creditUrl:'assets/projects/paris-credits.txt'}
);

// City miniatures share one category and their own project pages.
siteConfig.workCategories.splice(siteConfig.workCategories.findIndex(category => category.id === 'research'), 0, {id:'miniature',label:'Miniature',description:'可以探索的城市微缩场景。'});
Object.assign(siteConfig.works.find(work => work.url === 'project.html?id=paris'), {title:'巴黎 · 圣诞街景', category:'miniature'});
siteConfig.works.push({title:'天津 · 梧桐来信',category:'miniature',description:'Three.js 天津微缩街景',url:'project.html?id=tianjin',detail:'以天津五大道与海河为灵感的互动微缩街景，包含金黄梧桐、洋楼、摩天轮与流动的河水。可以旋转、缩放，切换昼夜，也可以点击建筑和摩天轮查看照片来信。建筑为艺术化组合，并非实景一比一还原。',images:[],externalUrl:'assets/projects/tianjin.html',externalLabel:'打开互动作品',creditUrl:'assets/projects/tianjin-credits.md'});

// Remove entries excluded from the portfolio and embed the Tianjin scene.
siteConfig.works = siteConfig.works.filter(work => !['project.html?id=guide','project.html?id=board'].includes(work.url));
Object.assign(siteConfig.works.find(work => work.url === 'project.html?id=tianjin'), {embed:'assets/projects/tianjin.html?preview=1'});

// Miniature display pages use the original interactive scenes.
siteConfig.works.find(w => w.url === 'project.html?id=paris').url = 'miniature.html?id=paris';
siteConfig.works.find(w => w.url === 'project.html?id=tianjin').url = 'miniature.html?id=tianjin';


siteConfig.works.push({title:'微纳米',category:'research',description:'微纳米气泡装置 · 三维模型',url:'micro/index.html'});

siteConfig.works = siteConfig.works.filter(work => work.url !== 'project.html?id=research');
siteConfig.works.find(work => work.url === 'micro/index.html').preview = 'micro/preview.html';

siteConfig.works.push({"title":"小红书健康饮食 Agent","category":"digital","description":"一个饮食主题，五张手绘图和一篇科普文案","image":"/media/xiaohongshu-cover.png","url":"project.html?id=xiaohongshu","type":"portrait","detail":"从“上班带饭怎么搭”这样的一餐出发，Codex Agent 会查阅指南与研究，把饮食建议拆成四页手绘图，配上封面、标题和正文。每页都能追溯资料来源，也可以只改其中一页，保留其他图文。","images":[],"galleryUrls":["/media/xiaohongshu-cover.png","/media/xiaohongshu-content.png"]});

siteConfig.works.unshift({title:'卷耳兔',category:'design',description:'羊毛毡角色设计',url:'https://ubook-d4gh9iup82fa06eae-1522777626.tcloudbaseapp.com/腾讯云静态网站预览/rabbit/index.html?v=2',preview:'https://ubook-d4gh9iup82fa06eae-1522777626.tcloudbaseapp.com/腾讯云静态网站预览/rabbit/index.html?preview=1&v=2'});

Object.assign(siteConfig.works.find(work => work.title === '卷耳兔'), {url:'/rabbit/design.html',preview:'/rabbit/design.html?preview=1'});

siteConfig.works.find(work => work.title === '卷耳兔').preview += '&v=2';
siteConfig.works.unshift({title:'四象符',category:'design',description:'Blender · 双面符纸三维模型',preview:'/talisman.html?preview',url:'project.html?id=talisman',detail:'朱砂、金雷、墨鹤、焰剑。四张符纸随风起伏，翻到背面，符文依然亮着。',images:[]});
siteConfig.works.unshift({title:'指尖开花',category:'design',description:'Blender · 樱花枝三维模型',preview:'/sakura.html?preview',url:'project.html?id=sakura',detail:'110 朵浅紫色的花，沿枯木一路开到枝梢。',images:[]});

siteConfig.works.unshift({title:'reciteHub',category:'digital',description:'猫咪书桌 · 英语单词闪卡',image:'/media/recitehub.jpg',url:'https://mikel-recitehub.pages.dev/',codebase:'https://github.com/mike1mi11er/reciteHub'});

siteConfig.works.unshift({title:'Relay',category:'digital',description:'中英文邮件 Agent · 跟踪承诺变化，起草双语回复',image:'/media/relay.png',url:'project.html?id=relay',detail:'合作方先确认接待 24 人，两天后又通知暂缓。Relay 按机构和事项整理往来邮件，标出改变安排的那句话，再根据最新进展起草中英文回复，留给你核对后发送。',images:[],galleryUrls:['/media/relay.png'],externalLabel:'在线体验',externalUrl:'https://mikel-agent-lab.pages.dev/',codebase:'https://github.com/mike1mi11er/Relay'});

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
   a.title=item.category==='digital'?'下载桌宠配置与精灵图 ZIP':'下载网页展示源码与模型 ZIP';
   a.textContent+=' ↓';
 }else{a.target='_blank';a.rel='noopener noreferrer';a.title='GitHub · '+item.title}
 a.setAttribute('aria-label',item.title+' · '+a.title);
 return a;
}
