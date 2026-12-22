from math import *
from itertools import combinations,product
from pathlib import Path
folder=Path('dist/assets')
def svg(pic,view='-110 -95 220 190'):
 return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{view}" fill="none" stroke="#342a1f" stroke-width="1.3" stroke-linejoin="round">{pic}</svg>'
def pos(a,r=77,n=7):
 return (round(r*sin(a*2*pi/n),3),round(-r*cos(a*2*pi/n),3))
def line(v,w,col='#33291d',sw=1.4,o=1):
 return f'<path d="M{v[0]:.2f} {v[1]:.2f}L{w[0]:.2f} {w[1]:.2f}" stroke="{col}" stroke-width="{sw}" opacity="{o}"/>'
def disk(v,r=5,col='#922f20'):
 x,y=v
 return f'<circle cx="{x:.2f}" cy="{y:.2f}" r="{r+1}" fill="#f8f1df" stroke-width=".8"/><circle cx="{x:.2f}" cy="{y:.2f}" r="{r}" fill="{col}" stroke="none"/><circle cx="{x-r*.27:.2f}" cy="{y-r*.35:.2f}" r="{r*.24:.2f}" fill="#fffae0" opacity=".7" stroke="none"/>'
def ring(r,col='#3a2a1d',w=1,a=1):
 return f'<circle r="{r}" stroke="{col}" stroke-width="{w}" opacity="{a}"/>'
def save(name,pic,view='-110 -95 220 190'):
 (folder/(name+'.svg')).write_text(svg(pic,view))
red='#8c3020';blue='#24465c';green='#225346';purple='#553851'
s=ring(88,red,1)+ring(78,red,1)+ring(91,red,.5)
for k in range(6):
 s+=line(pos(k,91,6),pos(k+3,91,6),red,2)+line(pos(k,91,6),pos(k+2,91,6),red,3.6)
 s+=line(pos(k,91,6),pos(k+1,91,6),red,3)+line(pos(k,78,6),pos(k+2,78,6),red,1.5)
for k in range(6):s+=disk(pos(k,91,6),4,red)
save('seal',s,'-100 -100 200 200')
s=ring(72,red,1.35)+ring(69.5,red,.6)
for k in range(7):
 s+=line(pos(k,72),pos(k+1,72),red,1.6)
 s+=f'<path transform="rotate({360*(k+.5)/7}) translate(0 -64.87)" d="M5 0L-5 -3L-3 0L-5 3Z" fill="{red}" stroke="none"/>'
for k in range(7):s+=disk(pos(k,72),5.4,red)
save('cyclic',s)
# An icosahedral Cayley graph: vertices are directed edges of the icosahedron.
p=(1+sqrt(5))/2
V=[v for a,b in product([1,-1],[p,-p]) for v in [(0,a,b),(b,0,a),(a,b,0)]]
E=[(i,j) for i in range(12) for j in range(12) if 1.99<dist(V[i],V[j])<2.01]
def proj(v):
 x,y,z=v
 a,b=.34,.43
 x,z=x*cos(a)+z*sin(a),-x*sin(a)+z*cos(a)
 y,z=y*cos(b)-z*sin(b),y*sin(b)+z*cos(b)
 return (x*45,y*45,z)
P={(i,j):proj([(2*x+y)/3 for x,y in zip(V[i],V[j])]) for i,j in E}
s=''
for u,v in sorted(combinations(E,2),key=lambda a:P[a[0]][2]+P[a[1]][2]):
 if (u[0]==v[0] and (u[1],v[1]) in P) or u==v[::-1]:
  front=P[u][2]+P[v][2]>0
  s+=line(P[u],P[v],blue,1.55 if front else .91,1 if front else .54)
for k in sorted(E,key=lambda a:P[a][2]):
 x,y,z=P[k]
 if z<0:s+=f'<circle cx="{x:.2f}" cy="{y:.2f}" r="1.6" stroke="none" fill="{blue}" opacity=".72"/>'
 else:s+=disk((x,y),2.47,blue)
save('alternating',s)
s=ring(44,green,2)+ring(41,green,.7)
for i in range(3):
 s+=line(pos(i,88,3),pos(i+1,88,3),green,1.9)+line(pos(i,88,3),pos(i+1.5,44,3),green,1.55)
for i in range(3):s+=disk(pos(i,88,3),5,green)+disk(pos(i+1.5,44,3),5,green)
s+=disk((0,0),5,green)
save('lie',f'<g transform="translate(0 14)">{s}</g>')
s=ring(75,purple,.8)+ring(79,purple,.5)
for k in range(11):
 for step in range(1,6):
  s+=line(pos(k,75,11),pos(k+step,75,11),purple,1 if step!=4 else 1.6,.8)
for k in range(11):s+=disk(pos(k,75,11),4.2,purple)
save('sporadic',s)

# Keep the labelled Fano plane in the history chapter.
def label(v,name,col):
 x,y=v
 vector='('+','.join(format(name,'03b'))+')'
 return f'<rect x="{x-17.5}" y="{y-8.5}" width="35" height="17" rx="8" stroke="{col}" stroke-width="1.3" fill="#fff9e9"/><text x="{x}" y="{y+3.4}" text-anchor="middle" fill="{col}" font-family="Arial,sans-serif" font-size="10" stroke="none">{vector}</text>'
s=ring(43,green,1.8)
for i in range(3):
 s+=line(pos(i,86,3),pos(i+1,86,3),green,1.9)+line(pos(i,86,3),pos(i+1.5,43,3),green,1.8)
for i in range(3):
 s+=label(pos(i,86,3),[1,2,4][i],green)+label(pos(i+1.5,43,3),[6,5,3][i],green)
s+=label((0,0),7,green)
save('lie-numbered',f'<g transform="translate(0 12)">{s}</g>')

from cubes import cubeprint
cubeprint()

# LCF sequence from MathWorld, Tutte 12-Cage.
steps=[17,27,-13,-59,-35,35,-11,13,-53,53,-27,21,57,11,-21,-57,59,-17]*7
adj=[[(i-1)%126,(i+1)%126,(i+steps[i])%126] for i in range(126)]
assert all(i in adj[j] for i,nb in enumerate(adj) for j in nb)
def cycle(i,j):
 paths=[[i]]; seen={i}
 for path in paths:
  for u in adj[path[-1]]:
   if u in seen or (path==[i] and u==j):continue
   if u==j:return path+[u,i]
   paths.append(path+[u]);seen.add(u)
c=min((cycle(i,j) for i in range(126) for j in adj[i]),key=len)
assert len(c)==13
def pt(i):return pos(i,182,126)
s=''.join(line(pt(i),pt(j),blue,1.4,.8) for i in range(126) for j in adj[i] if i<j)
s+=''.join(line(pt(i),pt(j),red,3.5) for i,j in zip(c,c[1:]))
s+=''.join(disk(pt(i),3.7 if i in c else 1.65,red if i in c else blue) for i in range(126))
save('tutte',s,'-192 -192 384 384')
