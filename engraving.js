// Orthogonal projection of the convex hull of (0, ±1, ±φ) and cyclic permutations.
(()=>{
const el=document.querySelector('#solid'),g=el.getContext('2d'),pi=Math.PI,tau=2*pi
const ink='#322417',red='#923a29',phi=(1+Math.sqrt(5))/2
const len=v=>Math.hypot(...v),sub=(v,w)=>v.map((x,i)=>x-w[i]),dot=(u,v)=>u.reduce((s,x,i)=>s+x*v[i],0),unit=v=>v.map(x=>x/len(v))
let pts=[],faces=[],edges=[]
for(let a of [1,-1])for(let b of [phi,-phi])pts.push([0,a,b],[b,0,a],[a,b,0])
for(let i=0;i<12;i++)for(let j=i+1;j<12;j++){
 if(len(sub(pts[i],pts[j]))>2.01)continue
 edges.push([i,j])
 for(let k=j+1;k<12;k++)if(len(sub(pts[k],pts[j]))<2.01 && len(sub(pts[k],pts[i]))<2.01)faces.push([i,j,k])
}
const original=[-0.34,.235,.115]
let angles=original.slice(),seed
function rnd(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
function rotate(p){let [x,y,z]=unit(p),[a,b,c]=angles
 ;[x,z]=[x*Math.cos(a)+z*Math.sin(a),z*Math.cos(a)-x*Math.sin(a)]
 ;[y,z]=[y*Math.cos(b)-z*Math.sin(b),y*Math.sin(b)+z*Math.cos(b)]
 return [x*Math.cos(c)-y*Math.sin(c),y*Math.cos(c)+x*Math.sin(c),z]
}
function style(w,a,col=ink){g.lineWidth=w;g.globalAlpha=a;g.strokeStyle=col;g.fillStyle=col}
function line(x,y,X,Y){g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()}
function ring(x,y,a,b=a,r=0,beg=0,end=tau){g.beginPath();g.ellipse(x,y,a,b,r,beg,end);g.stroke()}
function dotAt(x,y,r){g.beginPath();g.arc(x,y,r,0,tau);g.fill()}
function text(s,x,y,size=17){g.font='italic '+size+'px EB,Georgia,serif';g.textAlign='center';g.fillText(s,x,y)}
function backdrop(){
 seed=844
 for(let i=0;i<490;i++){
  let f=rnd()*2-1,l=Math.sqrt(1-f*f),y=171+f*15,x=58+f*22+l*(rnd()-.58)*373
  style(.24+rnd()*.66,.14+rnd()*.53)
  let s=Math.max(1,(188-Math.abs(x-58))*(.4+rnd()*.65))*l
  line(x-s*.76,y,x+s*.22,y+.18*rnd())
 }
 for(let i=0;i<75;i++){
  let x=(rnd()-.4)*441,y=177+(rnd()-.5)*42
  style(rnd()*.6+.22,rnd()*.43+.12);line(x-45*rnd(),y,x+30*rnd(),y-.14)
 }
 style(.72,.7);ring(0,0,196)
 style(.48,.57);ring(0,0,202,202,0,-2.96,-.25);ring(0,0,202,202,0,.05,2.92)
 style(.63,.7);line(-269,0,269,0);line(0,-214,0,197)
 style(.54,.58);line(-232,-137,230,136);line(-230,136,232,-137)
 style(.69,.68);ring(0,0,268,80,-.324)
 style(.55,.52);ring(0,0,275,85,-.324,2.62,4.17)
 style(.74,.65,red);ring(0,0,234,108,.39,3.53,5.97)
 g.setLineDash([4,4]);style(.74,.68,red);ring(0,0,234,108,.39,-.33,3.53)
 style(.75,.65);ring(0,0,245,155,-.44,3.74,6.28);g.setLineDash([])
 for(let i=0;i<180;i++){
  let a=i*pi/90,s=Math.sin(a),c=Math.cos(a),k=i%5?2.9:7.6
  style(i%5?.48:.83,.7);line(c*196,s*196,c*(196+k),s*(196+k))
 }
 for(let x of [-1,1])for(let y of [-1,1]){style(.7,.69);dotAt(x*168.72,y*99.48,2)}
 style(1,.92)
 text('A',-14,-202);text('B',-218,-7);text('C',222,-7);text('D',-229,153);text('E',236,-141)
 style(.8,.84,red);text('α',-200,-118,19);text('β',201,124,19)
}
function engrave(v,p,id){
 const q=id.map(i=>p[i]),n=unit([0,1,2].map(k=>id.reduce((a,i)=>a+v[i][k],0)))
 g.save();g.beginPath();q.forEach(([x,y])=>g.lineTo(x,y));g.closePath();g.clip()
 const light=dot(unit([-.73,-.88,.42]),n),dark=Math.min(1,Math.max(.015,.52-.58*light))
 g.globalAlpha=1;g.fillStyle='#faf3df';g.fill()
 style(1,.02+.19*dark,'#65442b');g.fill()
 let angle=Math.atan2(n[1],n[0])+.66
 function strokes(dir,space,weight,alpha){
  g.save();g.rotate(dir)
  let u=q.map(([x,y])=>[x*Math.cos(dir)+y*Math.sin(dir),y*Math.cos(dir)-x*Math.sin(dir)])
  let lo=Math.min(...u.map(j=>j[1])),hi=Math.max(...u.map(j=>j[1]))
  let xmin=Math.min(...u.map(j=>j[0])),xmax=Math.max(...u.map(j=>j[0]))
  for(let y=lo+1;y<hi;y+=space*(.91+.18*rnd())){
   let t=(y-lo)/(hi-lo),w=weight*(.87+.31*rnd())*(.7+.5*t)
   style(w,Math.min(1,alpha*(.9+.2*rnd())))
   g.beginPath();g.moveTo(xmin-4,y)
   for(let x=xmin;x<xmax+12;x+=7)g.lineTo(x,y+(rnd()-.5)*.38)
   g.stroke()
   if(rnd()>.55){style(w*.42,alpha*.84);let a=xmin+(xmax-xmin)*rnd();line(a,y+.78,a+rnd()*70,y+1.1)}
  }
  g.restore()
 }
 strokes(angle,2.8-.93*dark,.42+1.05*dark,.6+.39*dark)
 if(dark>.18)strokes(angle+1.16,4.9-2.73*dark,.24+.74*dark,.36+.59*dark)
 if(dark>.67)strokes(angle-.55,4.9,.54,.74)
 for(let k=0;k<3;k++){
  const [x,y]=q[k],[X,Y]=q[(k+1)%3]
  style(4,.17,'#fff8de');line(x,y,X,Y)
  let count=Math.floor(len([x-X,y-Y])*.65)
  for(let t=0;t<count;t++){
   let a=t/count,b=1-a,u=x*a+X*b,v=y*a+Y*b,f=rnd()*.16*(.35+dark)
   style(.22+rnd()*.38,.14+rnd()*.46);line(u,v,u*(1-f)+q[(k+2)%3][0]*f,v*(1-f)+q[(k+2)%3][1]*f)
  }
 }
 g.restore()
}
function draw(){
 g.clearRect(-310,-221,620,470);backdrop()
 const v=pts.map(rotate),p=v.map(([x,y])=>[183*x,183*y])
 const visible=faces.filter(id=>id.reduce((a,i)=>a+v[i][2],0)>0)
 for(let id of visible){seed=180*id[2]+id[1];engrave(v,p,id)}
 for(let [i,j] of edges){
  let count=visible.filter(a=>a.includes(i)&&a.includes(j)).length
  if(!count) continue
  let [x,y]=p[i],[X,Y]=p[j]
  style(count==2?1.31:1.85,1,'#201a12');line(x,y,X,Y)
  style(.53,.76);line(x+.71,y+.54,X+.53,Y+.87)
 }
}
let d=Math.min(3,Math.max(2,(window.devicePixelRatio||1)))
el.width=620*d;el.height=470*d;g.setTransform(d,0,0,d,310*d,221*d)
let start
el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);start=[e.clientX,e.clientY,...angles]}
el.onpointermove=e=>{if(!start)return;angles=[start[2]+(e.clientX-start[0])/105,start[3]-(e.clientY-start[1])/105,start[4]];draw()}
el.onlostpointercapture=()=>{start=null}
function reset(){angles=original.slice();draw()}
el.onkeydown=e=>{let key=e.key;if(key==='Home'){e.preventDefault();reset()}if(!key.startsWith('Arrow'))return;e.preventDefault();angles[/Left|Right/.test(key)?0:1]+=/Right|Up/.test(key)?.17:-.17;draw()}
document.querySelector('#reset-solid').onclick=reset
draw();document.fonts.ready.then(draw)
})()
