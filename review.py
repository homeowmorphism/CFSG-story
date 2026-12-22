"""Regression checks for attribution and the illustrated examples.
Pass --cache DIRECTORY to compare the pinned project metadata, source notices and M11 generators.
"""
from pathlib import Path
import argparse, html, re, urllib.request
from itertools import combinations, permutations
from credits import roles, maintainers, advisers, core_authors
from cubes import cubes, centers, actions
from lesson import half_turns
from definitions import sources

def texts(s):
    return ' '.join(html.unescape(re.sub(r'<[^>]+>','',s)).split())

def names_and_notices(cache):
    sites={'cfsg-team.yaml':'https://raw.githubusercontent.com/AxiomMath/CFSG/b74053fde8c09f763d5537cedc5270ef8a8676b0/formalization.yaml',
           'cfsg-project.html':'https://cfsg.axiommath.ai/','cfsg-blog.html':'https://axiommath.ai/research/the-enormous-theorem-formalized/'}
    for name,url in sites.items():
        if not (cache/name).is_file():
            with urllib.request.urlopen(url,timeout=35) as r:(cache/name).write_bytes(r.read())
    doc=(cache/'cfsg-team.yaml').read_text()
    quoted=lambda start,end:re.findall(r' - "([^"]+)"',doc.split(start+':',1)[1].split(end+':',1)[0])
    authors=quoted('authors','responsible_maintainers')
    actual=[a for group in roles.values() for a in group]
    assert sorted(authors)==sorted(actual) and len(set(actual))==31
    assert maintainers==quoted('responsible_maintainers','license')
    assert authors[:4]==core_authors
    advice=doc.split('acknowledgements:')[1].split('provided mathematical advice')[0].split('above. ')[-1]
    assert re.split(', | and ',advice.strip())==advisers
    history=texts(Path('dist/history.html').read_text())
    refs=texts(Path('dist/references.html').read_text())
    assert all(a in refs for a in actual+advisers+maintainers)
    assert all(a in history for a in core_authors)
    category=dict(zip(roles,['*†','*','†','◇']))
    for name in ['cfsg-project.html','cfsg-blog.html']:
        roster=texts((cache/name).read_text()).split('Core contributors',1)[1].split('*Mathematical contributors')[0]
        for role,people in roles.items():
            for p in people:
                expected=category[role]+('‡' if p=='Ken Ono' else '')
                assert re.search(re.escape(p+expected)+r'(?![*†◇‡])',roster),(p,role)
                assert (p in roster.split('Other contributors')[0])==(p in core_authors)
    notices='\n'.join(f.read_text() for f in Path('dist/assets').glob('*credits.txt'))
    count=0
    for stem,url in sources().items():
        source=(cache/(stem+'.lean')).read_text()
        if not source.startswith('/-\nCopyright'):continue
        header=source[2:].split('-/',1)[0].strip().split('\n\n')[0]
        assert url+'\n'+header in notices,(url,header)
        count+=1
    print(f'{len(authors)} author roles, {len(advisers)} advisers, {len(maintainers)} maintainers and {count} source notices matched.')
    # Interpret the zero-based Lean permutations independently of the JavaScript arrays.
    lean=(cache/'M11.lean').read_text()
    generators=[]
    for key in 'AB':
        section=lean.split('abbrev m11g'+key+' :',1)[1].split('\n\n')[0]
        image=list(range(11))
        for cycle in re.findall(r'List.formPerm \[([0-9, ]+)\]',section):
            points=list(map(int,cycle.split(',')))
            for i,j in zip(points,points[1:]+points[:1]):image[i]=j
        generators.append(tuple(image))
    group={tuple(range(11))}
    queue=list(group)
    for p in queue:
        for g in generators:
            q=tuple(g[i] for i in p)
            if q not in group:group.add(q);queue.append(q)
    assert len(group)==len({p[:4] for p in group})==7920
    blocks={tuple(sorted(i+1 for i in p[:5])) for p in group}
    assert len(blocks)==66 and len({q for b in blocks for q in combinations(b,4)})==330
    assert (1,2,3,6,10) in blocks
    print('M11 permutations read directly from Lean. All ordered quadruples, blocks and fifth points checked.')

def geometry():
    assert len(actions)==60 and all(sum(i in c for c in cubes)==2 for i in range(len(centers)))
    assert len(half_turns())==5
    lines={tuple(sorted([a,b,a^b])) for a,b in combinations(range(1,8),2)}
    symmetries=[p for p in permutations(range(1,8)) if all(p[a-1]^p[b-1]==p[c-1] for a,b,c in lines)]
    assert len(lines)==7 and len(symmetries)==168
    for n,k in [(6,3),(7,7)]:assert len({2*i%n for i in range(n)})==k
    print('Checked the five cubes, A5, five commuting triangles, all 5040 Fano permutations and the two walks.')

if __name__=='__main__':
    args=argparse.ArgumentParser()
    args.add_argument('--cache',type=Path)
    opts=args.parse_args()
    geometry()
    if opts.cache:names_and_notices(opts.cache)
