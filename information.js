const interests = [
 {name:'AI 探索', category:'CURIOSITY', text:'喜欢研究 AI，探索新工具，也享受把想法变成作品的过程。', size:'large'},
 {name:'浙江宁波', category:'ABOUT ME', text:'来自浙江宁波，这座城市是我的一部分。'},
 {name:'INTJ', category:'ABOUT ME', text:'习惯独立思考，也喜欢认真探索感兴趣的事情。'},
 {name:'洁癖', category:'ABOUT ME', text:'喜欢整洁、有秩序的环境。'},
 {name:'强迫症', category:'ABOUT ME', text:'会在意细节，也喜欢把事情整理得清清楚楚。'},
 {name:'吉他', category:'MUSIC', text:'喜欢吉他，喜欢用音乐给生活留一点空间。'},
 {name:'钢琴', category:'MUSIC', text:'喜欢钢琴，也喜欢琴键带来的声音。'},
 {name:'Taylor Swift', category:'MUSIC', text:'喜欢 Taylor Swift，也喜欢在音乐里发现故事。', size:'large'},
 {name:'滑板', category:'LIFESTYLE', text:'喜欢滑板，享受在移动中感受自由。'},
 {name:'插花', category:'LIFESTYLE', text:'喜欢插花，也喜欢花和植物带来的色彩。'},
 {name:'健身', category:'LIFESTYLE', text:'喜欢健身，在运动中保持自己的节奏。'},
 {name:'徒步', category:'OUTDOORS', text:'喜欢徒步，走到户外看看沿途的风景。'}
];
const field = document.getElementById('float-field');
const dialog = document.getElementById('info-dialog');
let lastTrigger;
interests.forEach((item, index) => {
 const button = document.createElement('button');
 button.type = 'button';
 button.className = `float-tag tag-${index + 1}${item.size ? ' tag-large' : ''}`;
 button.innerHTML = `<span aria-hidden="true" class="tag-spark">✳</span><span></span><span class="tag-arrow" aria-hidden="true">↗</span>`;
 button.children[1].textContent = item.name;
 button.addEventListener('click', () => {
  lastTrigger = button;
  document.getElementById('dialog-category').textContent = item.category;
  document.getElementById('dialog-title').textContent = item.name;
  document.getElementById('dialog-text').textContent = item.text;
  dialog.showModal();
 });
 field.append(button);
});
dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
dialog.addEventListener('close', () => lastTrigger?.focus());
