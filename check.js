const assert=require('node:assert/strict')
const vm=require('node:vm')
const {permutationClasses}=require('./dist/permutations.js')
const {makeM11,makePlane,makeA5,normalTest}=vm.runInNewContext(
 require('node:fs').readFileSync('dist/models.js','utf8')+';({makeA5,makeM11,makePlane,normalTest})',{permutationClasses})
const m=makeM11(),a=makeA5(),f=makePlane()
assert.equal(a.all.length,60)
assert.equal(m.blocks.length,66)
let q=new Set()
for(const b of m.blocks)for(const i of b){
 let c=b.filter(j=>j!==i)
 assert.equal(m.fifth(c),i);q.add(c.join())
}
assert.equal(q.size,330)
const per=new Set(['ABCDEFGHIJK'])
for(let s of per)for(let gen of [m.a,m.b])per.add(gen.slice(1).map(x=>s[x-1]).join(''))
assert.equal(per.size,7920)
for(let [x,y,z] of f.lines){
 assert.equal(x^y,z)
 for(let g of [f.cycle,f.shear])assert.equal(g(x)^g(y),g(z))
}
const sg=new Set(['1234567'])
for(let s of sg)for(let g of [f.cycle,f.shear])sg.add(s.split('').map(i=>g(+i)).join(''))
assert.equal(sg.size,168)
for(let s of a.all){
 let t=s;for(let k=0;k<3;k++)t=a.cross(a.turn(t));assert.equal(s,t)
 assert(a.point[s].every(Number.isFinite))
}
const orient=([x,y],[u,v],[w,z])=>(u-x)*(z-y)-(v-y)*(w-x)
let edges=a.all.flatMap(x=>a.adj(x).filter(y=>y>x).map(y=>[x,y]))
for(let [s,t] of edges)for(let [m,n] of edges){
 if(new Set([s,t,m,n]).size<4)continue
 let [p,q,r,u]=[s,t,m,n].map(x=>a.point[x])
 if(orient(p,q,r)*orient(p,q,u)<0&&orient(r,u,p)*orient(r,u,q)<0)throw Error('Graph crossing')
}
for(let d of [1,2,3])assert.equal(new Set(Array.from({length:7},(_,i)=>d*i%7)).size,7)
console.log('Passed. C7 step cycles, 60 even permutations, 90 planar edges, 168 automorphisms, 7 lines, 7920 permutations of 11, 66 blocks, all 330 choices of four.')

// The two groups in the closing comparison have equal size and different structures.
const clock=permutationClasses([Array.from({length:60},(_,i)=>(i+1)%60)])
assert.equal(clock.order,60)
assert(clock.divisors.includes(30))
assert.equal(new Set(Array.from({length:60},(_,i)=>2*i%60)).size,30)
for(const [mode,n] of Object.entries({cyclic:7,alternating:60,lie:168,sporadic:7920})){
 const result=normalTest(mode)
 console.log(mode,result)
 assert.equal(result.order,n)
 assert.equal(result.divisors.join(','),'1,'+n)
}

// Decode each displayed cycle independently and check the two right products.
assert.equal(new Set(Object.values(a.labels)).size,60)
assert.equal(a.labels['12345'],'e')
assert.equal(a.labels['51342'],'(1 5 2)')
assert.equal(a.labels[a.turn('51342')],'(2 3 4)')
assert.equal(a.labels[a.cross('51342')],'(2 5)(3 4)')
const counts={}
for(const s of a.all){
 const notation=a.labels[s]
 const images=Array.from('12345')
 const cycles=Array.from(notation.matchAll(/\(([1-5](?: [1-5])+)\)/g),m=>m[1].split(' '))
 const type=cycles.map(c=>c.length).join('+')||'identity'
 counts[type]=(counts[type]||0)+1
 for(const c of cycles){
  assert.equal(c[0],String(Math.min(...c)))
  for(let i=0;i<c.length;i++)images[c[i]-1]=c[(i+1)%c.length]
 }
 assert.equal(images.join(''),s)
 for(const move of [a.turn,a.cross]){
  assert.equal(move(s),Array.from(move('12345'),i=>images[i-1]).join(''))
 }
 for(const t of a.all)if(s!==t){
  const dx=Math.abs(a.layout[s][0]-a.layout[t][0])
  const dy=Math.abs(a.layout[s][1]-a.layout[t][1])
  assert(dx>(a.width(s)+a.width(t))/2+3||dy>25,'Overlapping cycles '+s+' '+t)
 }
}
assert.deepEqual(counts,{identity:1,'2+2':15,3:20,5:24})
assert.equal(m.fifth([1,2,3,6]),10)
assert.ok(m.blocks.some(s=>String(s)==='1,4,6,8,10'))
assert.deepEqual([3,5,6].map(f.shear).sort(),[2,5,7])
for(const [mode,values] of Object.entries({alternating:[12,12,15,20],lie:[21,24,24,42,56],sporadic:[165,440,720,720,990,990,990,1320,1584]}))
 assert.deepEqual([...normalTest(mode).classes],values)
console.log('Checked the 60 A5 cycles, generator products, spacing, example outputs and conjugacy class sizes.')
require('./bench/links.cjs')
