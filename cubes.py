"""The five cubes, built from the centers of faces of the same icosahedron.
Find every cube by choosing four antipodal pairs with the correct mutual
distances. Verify the entire rotation action from oriented face frames."""
from itertools import product, combinations, permutations
from math import sqrt, dist, sin, cos, isclose
from pathlib import Path

def dot(x,y):
    return sum(a*b for a,b in zip(x,y))

def scale(k,x):
    return tuple(k*a for a in x)

def det(x,y,z):
    return sum(x[i]*(y[(i+1)%3]*z[(i+2)%3]-z[(i+1)%3]*y[(i+2)%3]) for i in range(3))

phi=(1+sqrt(5))/2
vertices=[v for a,b in product([1,-1],[phi,-phi]) for v in [(0,a,b),(b,0,a),(a,b,0)]]
faces=[f for f in combinations(vertices,3) if all(isclose(dist(u,v),2) for u,v in combinations(f,2))]
centers=[tuple(sum(x)/phi**2 for x in zip(*f)) for f in faces] # radius sqrt(3)
assert len(centers)==20 and all(isclose(dot(v,v),3) for v in centers)
pairs=[(i,j) for i,j in combinations(range(20),2) if isclose(dot(centers[i],centers[j]),-3)]
cubes=[frozenset(k for p in subset for k in p) for subset in combinations(pairs,4)
       if all(isclose(abs(dot(centers[i],centers[j])),1)
              for (i,_),(j,_) in combinations(subset,2))]
assert len(cubes)==5
def frame(triple):
    return [tuple(round(dot(u,v),8) for u in triple) for v in centers]
start=frame(faces[0])
actions=set()
for face in faces:
    for triple in permutations(face):
        if det(*triple)*det(*faces[0])<0:continue
        target=frame(triple)
        image=[target.index(q) for q in start]
        actions.add(tuple(cubes.index(frozenset(image[i] for i in cube)) for cube in cubes))
even={p for p in permutations(range(5)) if sum(x>y for x,y in combinations(p,2))%2==0}
assert len(actions)==60 and actions==even

def project(v):
    x,y,z=v
    a,b=.30,.32  # Keep every face visible across the five projections.
    x,z=x*cos(a)+z*sin(a),-x*sin(a)+z*cos(a)
    y,z=y*cos(b)-z*sin(b),y*sin(b)+z*cos(b)
    return 44*x,-44*y,z

def cubeprint():
    points=list(map(project,centers))
    lines=[(a,b) for a,b in combinations(range(20),2) if isclose(dist(centers[a],centers[b]),2/phi)]
    assert len(lines)==30
    def edge(a,b,style):
        x,y,_=points[a]
        u,v,_=points[b]
        return f'<path d="M{x:.2f},{y:.2f}L{u:.2f},{v:.2f}" {style}/>'
    outline=''.join(edge(i,j,'stroke="#877861" opacity=".58" stroke-width="1.3"') for i,j in lines)
    for n,cube in enumerate(cubes,1):
        edges=[(i,j) for i,j in combinations(sorted(cube),2) if isclose(dist(centers[i],centers[j]),2)]
        assert len(edges)==12
        # Endpoints of the edge share two faces. Both must face away to be hidden.
        faces=[frozenset(i for i in cube if isclose(dot(centers[i],normal),1)) for normal in
               (scale(.5,tuple(a-b for a,b in zip(centers[i],centers[j]))) for i,j in edges)]
        faces+= [cube-side for side in faces]
        front=set().union(*(set(combinations(sorted(f),2)) for f in faces if sum(points[i][2] for i in f)>0))
        code=outline
        for a,b in sorted(edges,key=lambda e:e in front):
            code+=edge(a,b,'stroke="#184468" stroke-width="3.3"' if (a,b) in front else 'stroke="#184468" stroke-width="2.3" stroke-dasharray="5 4"')
        for i in sorted(cube):
            x,y,_=points[i]
            code+=f'<circle cx="{x:.2f}" cy="{y:.2f}" r="3" fill="#184468"/>'
        Path(f'dist/assets/cube-{n}.svg').write_text('<svg xmlns="http://www.w3.org/2000/svg" viewBox="-84 -84 168 168" stroke-linecap="round">'+code+'</svg>')

if __name__=='__main__':
    cubeprint()
