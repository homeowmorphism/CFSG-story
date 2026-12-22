function drawExample(root){
const el=id=>root.querySelector('#'+id),svg=root.querySelector('.graph'),status=root.querySelector('.position')
const mode=root.id
let ink='var(--accent)',cream='#fffaf0',red='#8b3023',choose,draw,selected=[]
const range=n=>Array.from({length:n},(_,i)=>i)
const pos=(i,n,r)=>[r*Math.sin(i*2*Math.PI/n),-r*Math.cos(i*2*Math.PI/n)]
function circle([x,y],r,fill,stroke=ink,w=1.6){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'"/>'}
function edge([x,y],[u,v],color=ink,w=1.55){return '<path d="M'+x+' '+y+'L'+u+' '+v+'" stroke="'+color+'" stroke-width="'+w+'" fill="none"/>'}
function node(p,i,active,ringed=false,select=false){
 const [x,y]=p,fill=active?ink:cream
 let tag=select?' class="point" tabindex="0" role="button" aria-label="Point '+i+'" aria-pressed="'+active+'" data-point="'+i+'"':''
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
 const {all,point,turn,cross,labels}=makeA5()
 let path=['12345']
 const label=s=>labels[s][0]+'₀₁₂₃₄'[+labels[s][1]]
 const enlarge=root.querySelector('.enlarge'),drawing=svg.parentNode
 function zoom(yes){
   drawing.classList.toggle('zoom',yes)
   enlarge.setAttribute('aria-pressed',yes)
   enlarge.textContent=yes?'Fit graph':'Enlarge'
   center()
 }
 function center(){
  if(!drawing.classList.contains('zoom'))return
  const [x,y]=point[path.at(-1)]
  drawing.scrollLeft=(x+215)*svg.clientWidth/430-drawing.clientWidth/2
  drawing.scrollTop=(y+205)*svg.clientHeight/410-drawing.clientHeight/2
 }
 enlarge.onclick=()=>zoom(!drawing.classList.contains('zoom'))
 draw=()=>{
  const current=path.at(-1)
  let pic=''
  const traversed=(s,t)=>path.some((x,i)=>i&&((x===s&&path[i-1]===t)||(x===t&&path[i-1]===s)))
  for(const s of all)for(const t of [turn(s),cross(s)]){
    if(t===cross(s)&&t<s)continue
    const hit=traversed(s,t)
    let line=edge(point[s],point[t],hit?red:t===turn(s)?ink:'#584024',hit?3:1.65)
    if(t===cross(s))line=line.replace('<path ','<path stroke-dasharray="3 2" ')
    pic+=line
  }
  for(const s of all){
   const here=current===s,[x,y]=point[s],c=here?red:ink
   const title=labels[s]+' · '+s.split('').join(' ')+(s==='12345'?' · identity':'')
   pic+='<g class="permutation" role="button" tabindex="'+(here?0:-1)+'" aria-label="'+title+'" aria-pressed="'+here+'" data-perm="'+s+'"><title>'+title+'</title>'+circle(point[s],12.8,'transparent','none')+circle(point[s],10.15,here?red:path.includes(s)?'#f5d5be':'#fffaf0',c,here?2:1.1)+'<text x="'+x+'" y="'+(y+4.1)+'" fill="'+(here?'white':ink)+'" text-anchor="middle">'+labels[s][0]+'<tspan dy="2.5" font-size="10">'+labels[s][1]+'</tspan></text></g>'
  }
  svg.setAttribute('aria-label','Cayley graph of A₅. Use the arrow keys to inspect vertices. Enter starts a walk at that vertex.')
  svg.innerHTML=pic
  say(label(current)+' = '+current.split('').join(' ')+(current==='12345'?'   ·   Identity':'')+'\nTurn → '+label(turn(current))+'     Cross → '+label(cross(current)))
  el('undo').disabled=path.length<2
  center()
 }
 const jump=s=>{path=[s];draw()}
 svg.onclick=e=>{const g=e.target.closest('[data-perm]');if(g)jump(g.dataset.perm)}
 svg.onkeydown=e=>{
  const s=e.target.dataset.perm
  if(!s)return
  if(e.key==='Enter'||e.key===' '){e.preventDefault();jump(s);svg.querySelector('[tabindex="0"]').focus();return}
  const offset={ArrowLeft:-1,ArrowRight:1,ArrowUp:-5,ArrowDown:5}[e.key]
  if(!offset)return
  e.preventDefault()
  const ordered=all.slice().sort((x,y)=>labels[x].localeCompare(labels[y]))
  const next=ordered[(ordered.indexOf(s)+offset+60)%60]
  svg.querySelector('[data-perm="'+next+'"]').focus()
  say(label(next)+' = '+next.split('').join(' ')+'\nPress Enter to start here.')
 }
 svg.onfocusout=e=>{
   if(e.relatedTarget&&!svg.contains(e.relatedTarget))draw()
 }
 el('turn').onclick=()=>{path.push(turn(path.at(-1)));draw()}
 el('cross').onclick=()=>{path.push(cross(path.at(-1)));draw()}
 el('undo').onclick=()=>{if(path.length>1)path.pop();draw()}
 root.querySelector('.reset').onclick=()=>jump('12345')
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
  const bits=x=>x.toString(2).padStart(3,'0')
  say(end?selected.map(bits).join(' + ')+' = '+bits(end)+'    ·    Line {'+[...selected,end].sort().join(', ')+'}':'Select '+(2-selected.length)+' more '+(selected.length?'point.':'points.'))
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
