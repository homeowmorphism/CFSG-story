// Exact, finite computations shared by the plates and their tests.
// One-line images are an internal key. Display disjoint cycles, omitting fixed points.
function cycleNotation(images){
 const seen=new Set(),cycles=[]
 for(let i=1;i<=images.length;i++)if(!seen.has(i)){
  const cycle=[]
  for(let j=i;!seen.has(j);j=Number(images[j-1])){seen.add(j);cycle.push(j)}
  if(cycle.length>1)cycles.push('('+cycle.join(' ')+')')
 }
 return cycles.join('')||'e'
}
function makeA5(){
 const turn=s=>s.slice(1)+s[0],cross=s=>s[1]+s[0]+s[3]+s[2]+s[4],back=s=>s[4]+s.slice(0,4)
 const adj=s=>[turn(s),cross(s),back(s)]
 const all=['12345'],point={},level={'12345':0}
 for(let i=1;i<5;i++){
  all.push(turn(all[i-1]))
  level[all[i]]=0
 }
 // Breadth-first order around the outer pentagon gives eight concentric rings.
 // Each middle ring has a pair of vertices in each of the five sectors.
 for(const s of all)for(const j of adj(s))if(!Object.hasOwn(level,j)){
  all.push(j);level[j]=level[s]+1
 }
 const radii=[191,159,131,111,90,67,49,23],offset=[0,0,19,9,24,13,36,36]
 const counts=radii.map(()=>0)
 for(const s of all){
  const j=level[s],k=counts[j]++,pair=j>=2&&j<=5
  const degrees=72*(pair?Math.floor(k/2):k)+(pair&&k%2?1:-1)*offset[j]
  const t=degrees*Math.PI/180
  point[s]=[Math.sin(t)*radii[j],-Math.cos(t)*radii[j]]
 }
 const labels=Object.fromEntries(all.map(s=>[s,cycleNotation(s)]))
 // A horizontal stretch leaves the edges planar and gives each cycle room.
 const layout=Object.fromEntries(all.map(s=>[s,[point[s][0]*2.45,point[s][1]*1.72]]))
 const width=s=>s==='12345'?26:labels[s].length===7?40:55
 return {all,level,point,layout,width,turn,cross,adj,labels}
}
function makeM11(){
 const a=[0,1,10,3,11,7,6,5,9,8,2,4],b=[0,4,5,8,3,6,9,7,1,2,10,11]
 const blocks=[[1,2,3,4,5]],seen=new Set(['1,2,3,4,5'])
 for(const block of blocks)for(const perm of [a,b]){
  const next=block.map(i=>perm[i]).sort((u,v)=>u-v)
  if(!seen.has(String(next))){seen.add(String(next));blocks.push(next)}
 }
 const fifth=chosen=>blocks.find(block=>chosen.every(i=>block.includes(i))).find(i=>!chosen.includes(i))
 return {blocks,a,b,fifth}
}
function makePlane(){
 const cycle=i=>((i<<1)&7)+(i>>2),shear=i=>i^((i&2)<<1)
 const lines=[[1,3,2],[2,6,4],[4,5,1],[1,7,6],[2,7,5],[4,7,3],[3,5,6]]
 return {lines,cycle,shear}
}

// Convert the four illustrations to zero-based permutation actions.
function normalTest(mode){
 if(mode==='cyclic')return permutationClasses([[1,2,3,4,5,6,0]])
 if(mode==='alternating')return permutationClasses([[1,2,3,4,0],[1,0,3,2,4]])
 if(mode==='lie'){
  const {cycle,shear}=makePlane()
  return permutationClasses([cycle,shear].map(f=>Array.from({length:7},(_,i)=>f(i+1)-1)))
 }
 if(mode==='sporadic'){
  const {a,b}=makeM11()
  return permutationClasses([a,b].map(g=>g.slice(1).map(i=>i-1)))
 }
 throw new TypeError('Unknown example')
}
