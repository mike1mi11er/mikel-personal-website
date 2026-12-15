function initialCollection(){
 const wishes=['靠自己赚到人生的第一桶金','体脂率保持20','拥有健康的社交圈和人际关系','做到每天健康饮食，睡够觉','学会一项新技能']
 const photos=[
  ['8-11','这波还是贪了','我谈恋爱啦哈哈哈哈哈哈！'],
  ['8-12','杭州，好评！','PS：其实我是棋异博士。'],
  ['10-3','幸福是淡淡的','好喜欢这样的日子，就这样淡淡的，很幸福呢。'],
  ['11-21','大一怎么啦！','两天前还在说想做科研，今天居然就混进去了。'],
  ['12-10','八级焊工来了','以后请叫我八级焊工，谢谢。']
 ]
 return {
  wishes:wishes.map((text,i)=>({id:'2027-'+i,text,done:false})),
  photos:photos.map(([id,title,note])=>({id,title,note,date:id.replace('-','.'),src:'age18/'+id+'.jpg',link:(['11-21','12-10'].includes(id)?'age-19':'age-18')+'.html#day-'+id}))
 }
}
if(typeof module!=='undefined')module.exports=initialCollection
