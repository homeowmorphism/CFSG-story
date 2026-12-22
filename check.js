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

// Every label is unique and the turn rule agrees with its subscript.
assert.equal(new Set(Object.values(a.labels)).size,60)
assert.equal(a.labels['12345'],'A0')
for(const s of a.all){
 const [letter,n]=a.labels[s]
 assert.equal(a.labels[a.turn(s)],letter+((+n+1)%5))
 assert.notEqual(a.labels[a.cross(s)][0],letter)
 assert.equal(a.cross(a.cross(s)),s)
 for(const t of a.all)if(s!==t)assert(Math.hypot(...a.point[s].map((x,i)=>x-a.point[t][i]))>24)
}
assert.equal(m.fifth([1,2,3,6]),10)
assert.ok(m.blocks.some(s=>String(s)==='1,4,6,8,10'))
assert.deepEqual([3,5,6].map(f.shear).sort(),[2,5,7])
for(const [mode,values] of Object.entries({alternating:[12,12,15,20],lie:[21,24,24,42,56],sporadic:[165,440,720,720,990,990,990,1320,1584]}))
 assert.deepEqual([...normalTest(mode).classes],values)
console.log('Checked the 60 A5 vertex labels, turn and cross rules, example outputs and conjugacy class sizes.')

// Check the labelled example in the README.
assert.equal(a.labels['34251'],'G0')
assert.equal(a.turn(a.turn(a.turn('34251'))),'51342')
assert.equal(a.labels['51342'],'G3')
assert.equal(a.turn('51342'),'13425')
assert.equal(a.labels['13425'],'G4')
assert.equal(a.cross('51342'),'15432')
assert.equal(a.labels['15432'],'L0')
