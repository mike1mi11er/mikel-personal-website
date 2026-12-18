(() => {
 if(navigator.connection?.saveData)return
 const links=[...document.querySelectorAll('#controls nav a')]
 const scene={information:'information',works:'works',experience:'experience',diary:'diary',someday:'jar',fragments:'fragments'}
 const images=new Map()
 function prepare(a){
  warm(a)
  const name=scene[a.getAttribute('href')]
  if(!name||images.has(name))return
  const img=new Image()
  img.fetchPriority='low'
  img.src=name+'.webp'
  images.set(name,img)
 }
 const warmed=new Set()
 function warm(a){
  if(warmed.has(a.href))return
  warmed.add(a.href)
  const l=document.createElement('link')
  l.rel='prefetch';l.href=a.href;l.as='document'
  document.head.append(l)
 }
 links.forEach(a=>{
  a.addEventListener('pointerenter',()=>prepare(a),{once:true})
  a.addEventListener('focus',()=>prepare(a),{once:true})
 })
 window.addEventListener('load',()=>{
  if(navigator.connection?.effectiveType?.includes('2g'))return
  links.forEach((a,i)=>setTimeout(()=>warm(a),300+250*i))
 })
})()
