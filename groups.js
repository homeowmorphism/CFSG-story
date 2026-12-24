function drawExample(root){
const el=id=>root.querySelector('#'+id),svg=root.querySelector('.graph'),status=root.querySelector('.position')
const mode=root.id
let ink='var(--accent)',cream='#fffaf0',red='#8b3023',choose,draw,selected=[]
const range=n=>Array.from({length:n},(_,i)=>i)
const pos=(i,n,r)=>[r*Math.sin(i*2*Math.PI/n),-r*Math.cos(i*2*Math.PI/n)]
function circle([x,y],r,fill,stroke=ink,w=1.6){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'"/>'}
function edge([x,y],[u,v],color=ink,w=1.55){return '<path d="M'+x+' '+y+'L'+u+' '+v+'" stroke="'+color+'" stroke-width="'+w+'" fill="none"/>'}
const vector=i=>"("+i.toString(2).padStart(3,"0").split("").join(", ")+")"
function node(p,i,active,ringed=false,select=false){
 const [x,y]=p,fill=active?ink:cream
 const label=mode==='lie'?vector(i):i
 let tag=select?' class="point" tabindex="0" role="button" aria-label="Point '+label+'" aria-pressed="'+active+'" data-point="'+i+'"':''
 if(mode==='lie'){
  const oval=(rx,ry,color,border,w)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+color+'" stroke="'+border+'" stroke-width="'+w+'"/>'
  return '<g'+tag+'>'+oval(41,25,'transparent','none',0)+(ringed?oval(40,23,'none',red,2.5):'')+oval(35,18,fill,ink,1.7)+'<text x="'+x+'" y="'+(y+5.5)+'" fill="'+(active?cream:ink)+'" text-anchor="middle" font-size="17">'+label+'</text></g>'
 }
 return '<g'+tag+'>'+circle(p,26,'transparent','none')+(ringed?circle(p,24,'none',red,2.3):'')+circle(p,18.4,fill,ink,1.8)+'<text x="'+x+'" y="'+(y+7)+'" fill="'+(active?cream:ink)+'" text-anchor="middle" font-size="22">'+i+'</text></g>'
}
const say=t=>status.textContent=t
function pick(event){
 const p=event.target.closest('[data-point]')
 if(!p)return
 const id=+p.dataset.point
 choose(id)
 if(event.type==='keydown')svg.querySelector('[data-point="'+id+'"]').focus()
}
svg.onclick=pick
svg.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(e)}}
if(mode==='cyclic'){
 let d=2,n=0,m=6
 draw=()=>{
  let path='',p=i=>pos(i%m,m,158),current=n*d%m
  const orbit=[0]
  while((orbit.at(-1)+d)%m)orbit.push((orbit.at(-1)+d)%m)
  const walk=[...orbit,0].slice(0,n+1)
  for(let i=0;i<m;i++){
   const used=walk.slice(0,-1).includes(i),c=used?ink:'#51483f'
   const [x,y]=p(i),[u,v]=p(i+d),r=Math.atan2(v-y,u-x)
   path+=edge(p(i),p(i+d),c,used?3:1.65)
   path+='<path fill="'+c+'" transform="translate('+(u-41*Math.cos(r))+' '+(v-41*Math.sin(r))+') rotate('+r*180/Math.PI+')" d="M9 0L-6 -6L-3 0L-6 6Z"/>'
  }
  const group=m===6?'C₆':'C₇'
  root.querySelector('.graph-name').textContent=group
  svg.setAttribute('aria-label',group+' with arrows from x to x + '+d+' modulo '+m)
  svg.innerHTML=path+range(m).map(i=>node(p(i),i,i===current,i!==current&&walk.includes(i))).join('')
  const finished=n===orbit.length
  say((n?walk.join(' → '):'Start at 0')+'   ·   '+new Set(walk).size+' of '+m+' visited'+(finished?'\n'+(n===m?'Every shift reached.':'Back at 0. The other shifts are out of reach.'):''))
  el('step').textContent=finished?'Walk again':'Take a step'
 }
 root.querySelectorAll('[data-modulus]').forEach(b=>b.onclick=()=>{
  m=+b.dataset.modulus;root.querySelectorAll('[data-modulus]').forEach(c=>c.setAttribute('aria-pressed',b===c))
  n=0;draw()
 })
 el('step-size').onchange=e=>{d=+e.target.value;n=0;draw()}
 el('step').onclick=()=>{n=(n*d%m===0&&n)?0:n+1;draw()}
 root.querySelector('.reset').onclick=()=>{d=2;el('step-size').value='2';n=0;draw()}
}
if(mode==='alternating'){
 const {all,point,layout,width,turn,cross,labels}=makeA5()
 const enlarge=root.querySelector('.enlarge'),drawing=svg.parentNode
 let path=['12345'],zoomed=false,compact=false
 const name=s=>s==='12345'?'e · Identity':labels[s]
 const vertices=new Map(),edges=new Map(),visits=new Map(),steps=new Map()
 const edgeKey=(a,b)=>a<b?a+b:b+a
 const widthOfEdge=()=>compact?1.45:1.8
 function count(map,key,d){
  const n=(map.get(key)||0)+d
  if(n)map.set(key,n)
  else map.delete(key)
 }
 function markVertex(s){
  const v=vertices.get(s),current=s===path.at(-1)
  v.group.setAttribute('tabindex',current?'0':'-1')
  v.group.setAttribute('aria-pressed',String(current))
  v.shape.setAttribute('stroke',current?red:ink)
  v.shape.setAttribute('fill',current?red:visits.has(s)?'#f5d5be':cream)
  v.shape.setAttribute('stroke-width',compact?(current?2.2:1.8):(current?2:1.3))
  if(compact)v.shape.setAttribute('r',current?10:7.2)
  if(v.label)v.label.setAttribute('fill',current?'white':ink)
 }
 function markEdge(key){
  const {line,arrow,dashed}=edges.get(key),hit=steps.has(key)
  const color=hit?red:dashed?'#584024':ink
  line.setAttribute('stroke',color)
  line.setAttribute('stroke-width',hit?3.5:widthOfEdge())
  if(arrow)arrow.setAttribute('fill',color)
 }
 function resetPath(s){
  const touched=[...visits.keys()],used=[...steps.keys()]
  visits.clear();steps.clear()
  visits.set(s,1);path=[s]
  for(const old of touched)markVertex(old)
  for(const key of used)markEdge(key)
  markVertex(s)
  announce()
 }
 function step(move){
  const a=path.at(-1)
  if(!move&&path.length<2)return
  const b=move?move(a):path.at(-2),key=edgeKey(a,b)
  if(move)path.push(b)
  else path.pop()
  count(visits,move?b:a,move?1:-1)
  count(steps,key,move?1:-1)
  markVertex(a);markVertex(b);markEdge(key)
  announce()
 }
 visits.set('12345',1)
 const format=s=>labels[s].replaceAll(' ','\u200a')
 function center(){
  if(!zoomed)return
  const [x,y]=layout[path.at(-1)]
  drawing.scrollLeft=(x+483)*svg.clientWidth/966-drawing.clientWidth/2
  drawing.scrollTop=(y+352)*svg.clientHeight/648-drawing.clientHeight/2
 }
 function refresh(){
  compact=!zoomed&&drawing.clientWidth<620
  enlarge.setAttribute('aria-pressed',zoomed)
  enlarge.textContent=zoomed?'Fit graph':compact?'All 60 labels':'Enlarge'
  drawing.classList.toggle('zoom',zoomed)
  renderGraph()
 }
 enlarge.onclick=()=>{zoomed=!zoomed;refresh()}
 // The viewBox changes the drawing height. Defer that write until after
 // the browser finishes delivering layout notifications for this frame.
 let pendingResize=0
 new ResizeObserver(([entry])=>{
  if(zoomed||pendingResize||compact===(Math.round(entry.contentRect.width)<620))return
  pendingResize=requestAnimationFrame(()=>{
   pendingResize=0
   if(!zoomed&&compact!==(drawing.clientWidth<620))refresh()
  })
 }).observe(drawing)
 function renderGraph(){
  const coords=compact?point:layout
  vertices.clear();edges.clear()
  svg.setAttribute('viewBox',compact?'-208 -213 416 390':'-483 -352 966 648')
  let pic=''
  const segments=[]
  for(const s of all)for(const t of [turn(s),cross(s)]){
    const dashed=t===cross(s)
    if(dashed&&t<s)continue
    segments.push([edgeKey(s,t),dashed])
    const color=dashed?'#584024':ink
    const [x,y]=coords[s],[u,v]=coords[t],dx=u-x,dy=v-y
    const line=edge(coords[s],coords[t],color,widthOfEdge())
    pic+=dashed?line.replace('<path ','<path stroke-dasharray="'+(compact?'3 2':'5 3')+'" '):line
    if(!dashed){
     // Center the arrow between the outlines, even for labels of unequal width.
     const pad=k=>Math.min(width(k)/(2*Math.abs(dx)),11/Math.abs(dy))
     const mid=compact ? .5 : (1+pad(s)-pad(t))/2
     const angle=Math.atan2(dy,dx)*180/Math.PI
     const scale=compact ? .65 : Math.min(1,Math.hypot(dx,dy)*(1-pad(s)-pad(t))/11)
     pic+='<path transform="translate('+(x+mid*dx)+' '+(y+mid*dy)+') rotate('+angle+') scale('+scale+')" d="M-4 -4L5 0L-4 4Z" fill="'+color+'"/>'
    }
  }
  for(const s of all){
   const [x,y]=coords[s],stroke=ink
   const box=width(s),fill=ink
   pic+='<g class="permutation" role="button" tabindex="-1" aria-label="'+name(s)+'" aria-pressed="false" data-perm="'+s+'"><title>'+name(s)+'</title>'
   if(compact){
    pic+=circle(coords[s],13,'transparent','none')+circle(coords[s],7.2,cream,stroke,1.8)
    if(s==='12345')pic+='<text x="'+x+'" y="'+(y+4.5)+'" text-anchor="middle" fill="'+fill+'">e</text>'
   }else{
    pic+='<rect x="'+(x-box/2)+'" y="'+(y-11)+'" width="'+box+'" height="22" rx="11" fill="'+cream+'" stroke="'+stroke+'" stroke-width="1.3"/><text x="'+x+'" y="'+(y+5.1)+'" fill="'+fill+'" text-anchor="middle">'+format(s)+'</text>'
   }
   pic+='</g>'
  }
  svg.setAttribute('aria-label','Cayley graph of A₅. Arrow keys inspect permutations. Enter starts a walk at that vertex.')
  svg.innerHTML=pic
  let line=svg.firstElementChild
  for(const [key,dashed] of segments){
   const arrow=dashed?null:line.nextElementSibling
   edges.set(key,{line,arrow,dashed})
   line=(arrow||line).nextElementSibling
  }
  for(const group of svg.querySelectorAll('[data-perm]')){
   const shape=group.querySelector(compact?'circle:last-of-type':'rect')
   vertices.set(group.dataset.perm,{group,shape,label:group.querySelector('text')})
  }
  for(const s of visits.keys())markVertex(s)
  for(const key of steps.keys())markEdge(key)
  announce()
 }
 function announce(recenter=true){
  const previous=path.at(-2),current=path.at(-1)
  if(previous){
   const move=turn(previous)===current?turn:cross
   say(labels[previous]+' '+labels[move('12345')]+' = '+labels[current])
  }else say(name(current))
  el('undo').disabled=path.length<2
  if(recenter)center()
 }
 const jump=resetPath
 svg.onclick=e=>{const g=e.target.closest('[data-perm]');if(g)jump(g.dataset.perm)}
 svg.onkeydown=e=>{
  const s=e.target.dataset.perm
  if(!s)return
  if(e.key==='Enter'||e.key===' '){e.preventDefault();jump(s);svg.querySelector('[tabindex="0"]').focus();return}
  const offset={ArrowLeft:-1,ArrowRight:1,ArrowUp:-5,ArrowDown:5}[e.key]
  if(!offset)return
  e.preventDefault()
  const next=all[(all.indexOf(s)+offset+all.length)%all.length]
  svg.querySelector('[data-perm="'+next+'"]').focus()
  say(name(next)+' · Press Enter to start here.')
 }
 svg.onfocusout=e=>{if(e.relatedTarget&&!svg.contains(e.relatedTarget))announce(false)}
 el('turn').onclick=()=>step(turn)
 el('cross').onclick=()=>step(cross)
 el('undo').onclick=()=>step(null)
 root.querySelector('.reset').onclick=()=>jump('12345')
 draw=refresh
}
if(mode==='lie'){
 const {cycle,shear,lines}=makePlane()
 const points=[null,[0,-174],[164,110],[82,-32],[-164,110],[-82,-32],[0,110],[0,15.33]]
 selected=[1,2]
 draw=()=>{
  let pic='',end=selected.length===2?selected[0]^selected[1]:0
  for(let l of lines){
   const active=end&&l.includes(end)&&l.includes(selected[0]),weight=active?4.5:1.5,color=active?red:'#766a55'
   pic+=l===lines.at(-1)?circle(points[7],94.67,'none',color,weight):edge(points[l[0]],points[l[2]],color,weight)
  }
  svg.innerHTML=pic+range(7).map(j=>node(points[j+1],j+1,selected.includes(j+1),end===j+1,true)).join('')
  say(end?selected.map(vector).join(' + ')+' = '+vector(end):'Select '+(2-selected.length)+' more '+(selected.length?'point.':'points.'))
  el('shift').disabled=el('shear').disabled=!end
 }
 choose=id=>{selected=selected.length>=2?[id]:selected.includes(id)?[]:[...selected,id];draw()}
 el('shift').onclick=()=>{selected=selected.map(cycle);draw()}
 el('shear').onclick=()=>{selected=selected.map(shear);draw()}
 root.querySelector('.reset').onclick=()=>{selected=[];draw()}
}
if(mode==='sporadic'){
 const {a,b,fifth}=makeM11(),p=i=>pos(i-1,11,168)
 selected=[1,2,3,4]
 draw=()=>{
  let pic=circle([0,0],168,'none','#ac9e83',1),end=selected.length===4?fifth(selected):0
  const set=end?[...selected,end]:selected
  for(let x of set)for(let y of set)if(y>x)pic+=x===end||y===end?edge(p(x),p(y),red,2).replace('<path ','<path stroke-dasharray="6 4" '):edge(p(x),p(y),ink,1.7)
  svg.innerHTML=pic+range(11).map(j=>node(p(j+1),j+1,selected.includes(j+1),j+1===end,true)).join('')
  say(end?'{'+selected.slice().sort((u,v)=>u-v).join(', ')+'}    ·    Fifth point   '+end:'Choose '+(4-selected.length)+' more '+(selected.length===3?'point.':'points.'))
  el('genA').disabled=el('genB').disabled=!end
 }
 choose=id=>{selected=selected.includes(id)?selected.filter(i=>i!==id):selected.length===4?[id]:[...selected,id];draw()}
 el('genA').onclick=()=>{selected=selected.map(i=>a[i]);draw()}
 el('genB').onclick=()=>{selected=selected.map(i=>b[i]);draw()}
 root.querySelector('.reset').onclick=()=>{selected=[];draw()}
}
draw()
}
function setUpTest(root){
 const section=root.querySelector('.calculation')
 const find=q=>section.querySelector(q),pieces=find('.pieces'),out=find('.count'),answer=find('.answer')
 const {order,classes,possibilities,sizes,divisors}=normalTest(root.id)
 const nums=[1,...classes]
 const fmt=n=>n.toLocaleString('en-US')
 pieces.innerHTML=nums.map((n,i)=>'<button aria-label="Class '+(i+1)+', size '+n+'" aria-pressed="'+(i===0)+'" '+(i===0?'disabled':'')+'>'+fmt(n)+'</button>').join('')
 function count(){
  let n=0
  Array.from(pieces.children).forEach((b,i)=>{if(b.getAttribute('aria-pressed')==='true')n+=nums[i]})
  out.textContent=fmt(n)+(order%n?' does not divide ':' divides ')+fmt(order)+'.'+(n===1?' Identity alone.':n===order?' Whole group.':'')
  answer.textContent=''
 }
 pieces.querySelectorAll('button:enabled').forEach(b=>b.onclick=()=>{
  b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');count()
 })
 find('.allcases').onclick=()=>{
  answer.textContent=fmt(possibilities)+' choices yield '+fmt(sizes)+' distinct sizes. Only '+divisors.map(fmt).join(' and ')+' divide the group order. No proper nontrivial normal subgroup is possible.'
 }
 find('.clearcase').onclick=()=>{pieces.querySelectorAll('button:enabled').forEach(b=>b.setAttribute('aria-pressed','false'));count()}
 count()
}

// The four examples share one page. Fragment links are ordinary jumps.
for(const chapter of document.querySelectorAll('.chapter')){
 drawExample(chapter)
 if(chapter.querySelector('.calculation'))setUpTest(chapter)
}
