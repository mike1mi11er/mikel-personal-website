(()=>{
 if(window!==top||matchMedia('(prefers-reduced-motion: reduce)').matches)return
 if(location.pathname.endsWith('.html')){
  const id=location.pathname.split('/').pop().split('.')[0]
  try{sessionStorage.setItem('mikel-painted-v3-'+id,Date.now())}catch{}
 }
 const field=document.createElement('div')
 field.className='dust-field'
 field.setAttribute('aria-hidden','true')
 let seed=537
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 for(let i=0;i<(innerWidth>740?17:9);i++){
 const dot=document.createElement('i')
 dot.style.cssText='left:'+rand()*100+'%;top:'+rand()*108+'%;--size:'+(1.2+rand()*2.7)+'px;--cycle:'+(8+rand()*11)+'s;--start:-'+rand()*19+'s'
 field.append(dot)
 }
 document.body.append(field)
})()
