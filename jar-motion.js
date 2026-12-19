(() => {
  const jar = document.querySelector('.jar')
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  // Reference coordinates in the 1260 x 949 composition.
  const width = 949 * 1.7769, height = width * 941 / 1672
  const left = 0.77 * (1260 - width), top = (949 - height) / 2
  function sprite(x,y,w,h,points,sourceX=x,sourceY=y) {
    const el = document.createElement('div')
    const u = sourceX-left, v = sourceY-top
    Object.assign(el.style,{
      position:'absolute', left:100*(x-left)/width+'%', top:100*(y-top)/height+'%',
      width:100*w/width+'%', height:100*h/height+'%',
      background:'url(jar.webp) '+100*u/(width-w)+'% '+100*v/(height-h)+'% / '+100*width/w+'% '+100*height/h+'%',
      clipPath:points.length ? 'polygon('+points.map(([a,b])=>100*a/w+'% '+100*b/h+'%').join(',')+')' : 'none'
    })
    el.setAttribute('aria-hidden','true')
    jar.append(el)
    return el
  }
  function start() {
    if (motion.matches || jar.dataset.moving) return
    jar.dataset.moving='1'
    const corkShape=[[0,18],[9,13],[48,6],[112,1],[176,0],[236,5],[266,11],[273,17],[260,71],[10,73]]
    const cork=sprite(837,204,273,73,corkShape)
    cork.style.transformOrigin='50% 100%'
    const cycle=12400, epoch=document.timeline.currentTime
    function play(el,frames,duration=cycle,delay=0){
      const a=el.animate(frames,{duration,delay,iterations:Infinity})
      a.startTime=epoch
    }
    const hits=[[1800,-1],[4700,1],[8100,-1],[8750,1]]
    const lid=[]
    for(const [time,sign] of hits){
      const strong=time===8750
      for(const [dt,lift,angle] of [[0,0,0],[105,strong?25:14,strong?6:4],[235,0,0],[295,3,-.9],[390,0,0]]){
        lid.push({offset:(time+dt)/cycle,transform:'scale('+(1+lift*.0019)+','+(1+lift/73)+') skewX('+sign*angle*.45+'deg)',easing:lift?'ease-in':'ease-out'})
      }
    }
    play(cork,lid)
    const ivory=[[0,26],[24,14],[35,0],[39,0],[54,14],[77,22],[77,25],[66,42],[68,63],[65,66],[42,61],[16,67],[14,64],[13,42]]
    const honey=[[0,25],[25,15],[41,0],[44,0],[56,15],[82,26],[82,30],[68,48],[66,69],[63,72],[40,64],[12,71],[9,69],[12,47]]
    function idle(x,y,w,h,shape,period,jump,delay){
      // Feather clean wood around the entire footprint, including the contact shadow.
      const patch=sprite(x-10,y-9,w+20,h+21,[],505,y-9)
      patch.style.maskComposite='intersect'
      patch.style.maskImage='linear-gradient(to right,transparent,black 10% 90%,transparent),linear-gradient(transparent,black 11% 88%,transparent)'
      patch.style.background='radial-gradient(ellipse 41% 11% at 52% 84%,#2b0902dc,transparent),'+patch.style.background
      const paper=sprite(x,y,w,h,shape)
      paper.style.transformOrigin='50% 95%'
      play(paper,[[0,0,0,1],[.08,0,-2,.95],[.18,jump,5,1],[.28,0,-2,.94],[.34,2,1,1],[.4,0,0,1],[1,0,0,1]].map(([offset,d,r,s])=>({
        offset,transform:'translateY('+(-100*d/h)+'%) rotate('+r+'deg) scaleY('+s+')',easing:d?'ease-in':'ease-out'
      })),period,delay)
    }
    idle(613,702,78,68,ivory,3570,9,350)
    idle(694,740,82,73,honey,4630,6,1510)
    const pink=[[0,31],[27,22],[40,1],[55,22],[78,31],[63,49],[66,74],[40,66],[14,74],[15,49]]
    // Each leg ends at a wall, the pile, or the underside of the stopper.
    function fly(sx,sy,w,h,shape,route){
      const [_,x0,y0]=route[0]
      const paper=sprite(x0-w/2,y0-h/2,w,h,shape,sx,sy)
      paper.style.zIndex=1
      play(paper,route.map(([t,x,y,r,s=1])=>({
        offset:t/cycle, transform:'translate('+(x-x0)*100/w+'%,'+(y-y0)*100/h+'%) rotate('+r+'deg) scale('+s+')',
        easing:'cubic-bezier(.29,.34,.69,.76)'
      })))
    }
    fly(925,681,79,75,pink,[
      [0,965,718,0,0],[175,965,701,-4,0],[310,958,666,-8,.91],[890,793,526,-162],[1380,934,610,-246],[1800,934,388,-373],[2340,1146,538,-541],[2800,1018,622,-646],[3100,963,667,-710,.93],[3250,963,704,-720,0],[5200,963,704,-720,0],[5360,963,665,-695,.94],[5900,1140,566,-525],[6500,878,458,-370],[7040,795,576,-293],[7560,968,621,-155],[8100,938,388,0],[8430,860,518,91],[8930,985,612,175],[9400,1127,506,291],[9980,963,667,360,.94],[10130,965,718,360,0],[12400,965,718,360,0]
    ])
    fly(694,740,82,71,honey,[
      [0,1030,705,0,0],[990,1030,705,0,0],[1150,1030,664,12,.85],[1680,1136,538,154],[2310,874,475,315],[2780,805,602,421],[3310,1011,619,535],[3850,1144,542,705],[4220,1062,612,792],[4700,985,388,958],[5240,800,530,1125],[5740,960,665,1260,.8],[5930,960,704,1300,0],[7750,1040,687,0,0],[7940,1045,642,35,.9],[8330,1144,534,126],[8750,991,388,242],[9220,800,531,388],[9660,912,633,504],[10150,1070,566,643],[10700,1030,674,720,.85],[10840,1030,705,720,0],[12400,1030,705,720,0]
    ])
  }
  motion.addEventListener('change',()=>{
    for(const el of jar.querySelectorAll('[aria-hidden=true]'))el.remove()
    delete jar.dataset.moving
    start()
  })
  const afterFade=()=>setTimeout(start,500)
  if(frameElement?.dataset.standby)addEventListener('show-wishes',afterFade,{once:true})
  else afterFade()
})()


