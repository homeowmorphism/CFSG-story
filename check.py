"""Validate internal references and inline bibliographic notes on the built site."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit
import hashlib, json, re
import story_links
directory=Path('dist')
sources=json.loads((directory/'site.js').read_text().split('const sources=')[1].split(';\n',1)[0])
ids={}
links=[]
noted=set()
claims=[]
class Read(HTMLParser):
    def handle_starttag(self,tag,attributes):
        attrs=dict(attributes)
        if 'id' in attrs:
            assert attrs['id'] not in ids[file], (file,attrs)
            ids[file].add(attrs['id'])
        if 'data-lean' in attrs:
            assert attrs['aria-controls']=='lean-margin' and attrs['tabindex']=='0'
            claims.append(attrs['data-lean'])
        if 'data-note' in attrs:
            key=attrs['data-note']
            assert key in sources
            noted.add(key)
        for a in ('href','src'):
            if a in attrs:links.append((file,attrs[a]))
for file in directory.glob('*.html'):
    ids[file]=set()
    content=file.read_text()
    assert '[[' not in content and 'undefined' not in content, file
    assert '{{' not in content and '}}' not in content
    assert 'margin.js' in content
    nav=content.split('<nav ')[1].split('</nav>')[0]
    assert 'lean.html' not in nav and 'axiom.html' not in nav
    assert 'id="navbtn"' in content and content.count('<h1>')==1,file
    assert re.findall('href="([^"]+)"',nav)==['index.html','history.html','map.html','references.html']
    assert nav.count('<a ')==4 and nav.count('aria-current="page"')==1
    assert content.count('class="next-chapter"')==int(file.stem!='references')
    anchors=re.findall(r'data-open-lean="([^"]+)"',content)
    assert len(anchors)==dict(index=5,history=1,map=1,references=0)[file.stem],file
    for anchor in anchors:assert f'data-lean="{anchor}"' in content
    if file.stem=='index':
        for k in ['cyclic','alternating','lie','sporadic']:
            assert f'class="chapter {k}"' in content and f'id="{k}-simplicity"' in content
        assert '<details' not in content
    Read().feed(content)
    assert {'lean-margin','live-lean','launch-lean'} <= ids[file]
    assert 'alt="">homeowmorphism</a>' in content
    description=re.search(r'<meta name="description" content="([^"]+)">',content)[1]
    assert len(description)>70 and f'property="og:description" content="{description}"' in content
    if file.stem=='index': assert 'wielding the old and the new.' in description
    assert content.index('src="lean-live.js?v=') < content.index('src="margin.js?v=')
assert {f.stem for f in ids}=={'index','history','map','references'}
assert 'license' in ids[directory/'references.html']
assert (directory/'assets/Lean-license.txt').read_bytes() == Path('LICENSE').read_bytes()
redirects=(directory/'_redirects').read_text().splitlines()
assert len(redirects)==16
for rule in redirects:
    source,target,status=rule.split()
    path,anchor=target.split('#')
    new_page=directory/((path.lstrip('/') or 'index')+'.html')
    assert anchor in ids[new_page] and status=='302'
for file,target in links:
    parts=urlsplit(target)
    if parts.scheme:
        assert parts.scheme=='https' and parts.netloc, target
        continue
    dest=file.parent/parts.path if parts.path else file
    assert dest.is_file(),(file,target)
    assert not parts.fragment or parts.fragment in ids[dest], (file,target)
assert not set(sources)-noted, set(sources)-noted
print(len(ids),'pages,',len(links),'link and asset references,',len(noted),'works cited. Local file and fragment checks passed.')


# Verify every citation and every pinned extract is reachable from a page.
from definitions import aliases
from reading import data
from scope import scopes
assert data.keys()==scopes.keys()
js=(directory/'margin.js').read_text()
reader=json.loads(js.split('const folios=')[1].split(';\n',1)[0])
code=json.loads(js.split('const extracts=')[1].split(';\n',1)[0])
cache=json.loads(Path('extracts.json').read_text())
assert code=={u:cache[u] for u in code}
assert set(claims)==set(reader),set(claims)^set(reader)
exported = (directory / 'literature-links.jsonl').read_bytes()
assert exported == story_links.export(ids, reader, code, sources), 'Rebuild the Literature Links file'
rows = exported.splitlines()
assert len(rows) == len(set(rows)), 'Duplicate Literature Links annotations'
objects = [json.loads(line) for line in rows]
for page in ids:
    raw = page.read_bytes()
    digest = hashlib.sha256(raw).hexdigest()
    expected = raw.count(b'data-word=') + raw.count(b'data-pair=') // 2
    targets = [r['object'][0] for r in objects if r['subject'][0]['sha256'] == digest]
    assert len(targets) == raw.count(b'data-lean=') + expected, page
    assert sum('bytes' in obj['location'] for obj in targets) == expected, page
print(len(rows), 'Literature Links annotations cover all passages and highlighted phrases.')
used=set()
for k,entry in reader.items():
    assert len(entry['sections'])>=1
    for name,url in entry['sections']:
        assert re.search(r'/blob/[0-9a-f]{40}/.+\.lean#L[0-9]+-L[0-9]+$',url),url
        assert code[url].strip()
        used.add(url)
assert used==set(code)
definitions=json.loads(Path('definitions.json').read_text())
assert definitions['aliases']==aliases
from sync_reader import verify as verify_reader
verify_reader()
from proofs.names import with_destinations
with_destinations(definitions)
assert list(definitions["overrides"]) == sorted(definitions["overrides"])
assert {'Fact','Irreducible','Monoid'} <= definitions['locations'].keys()
assert json.JSONDecoder().raw_decode(js.split('const declarations=')[1])[0]=={'symbols':{},'aliases':{}}
assert definitions==json.JSONDecoder().raw_decode((directory/'source-index.js').read_text().split('definitions=',1)[1])[0]
assert 'source-index.js?v=' in js
contexts=json.loads(Path('live-contexts.json').read_text())
assert contexts==json.JSONDecoder().raw_decode(js.split('const liveContexts=')[1])[0]
assert contexts.keys() <= used
for url, ctx in contexts.items():
    assert 'import Mathlib' in ctx['before']
    assert not re.search(r'\b(?:sorry|admit|axiom)\b',ctx['before']+code[url]+ctx['after'])
from proofs.build import validate, OUTPUT, SCRIPT, VARIANT
assert validate() in js
records=json.loads(OUTPUT.read_text()[len(SCRIPT):].rstrip(';\n'))
assert records.keys()==contexts.keys()|{VARIANT}
assert records[VARIANT]['errors'] and 'Fact (Nat.Prime p)' in records[VARIANT]['errors'][0]
assert all(not records[key]['errors'] for key in contexts)
assert all(set(r)=={'digest','tokens','errors'} for r in records.values())
ref_text=(directory/'references.html').read_text()
assert f'{len(contexts)} of {len(used)}' in ref_text and f'other {len(used)-len(contexts)} carry' in ref_text
print(len(contexts),'saved Lean checks with SubVerso annotations.')
assert all(v in definitions['symbols'] for v in aliases.values())
for key in ['ClassificationStatement','Group','Finite','CFSGIndex','CFSGIndex.Group','MulEquiv','IsSimpleGroup','Nonempty','classification']:
    assert key in definitions['symbols']
assert not any('Proof notes' in f.read_text() for f in ids)
print(len(definitions['symbols']),'indexed declarations,',len(definitions['locations']),'external definition links.')
print(len(claims),'passages linked to Lean,',len(used),'line ranges.')
files=Path('milestones.txt').read_text().splitlines()
assert len(files)==len(set(files))==110
assert all(('/CFSG/Milestones/'+f+'"') in Path('dist/references.html').read_text() for f in files)
print(len(files),'top-level milestone files indexed.')


cover=(directory/'index.html').read_text()
names=['cyclic','alternating','lie','sporadic']
assert re.findall(r'class="family \w+" href="#(\w+)"',cover)==names
assert re.findall(r'<section class="chapter (\w+)"',cover)==names
for name in names:
    assert '<text' not in (directory/f'assets/{name}.svg').read_text()
assert '<text' in (directory/'assets/lie-numbered.svg').read_text()
assert cover.count('What makes a group simple?')==2
assert 'class="calculation" id="cyclic-simplicity"' not in cover
assert cover.count('class="calculation"')==3
assert '.chapter{display:none}' not in (directory/'style.css').read_text()
assert all((directory/f'assets/cube-{i}.svg').is_file() for i in range(1,6))
for page in ids:
    assert {'lean-back','lean-original','lean-guide','check-row','launch-lean'}<=ids[page]
    assert {'lean-details','lean-more','lean-info','proof-setup','proof-toggle','proof-view','proof-goals'}.isdisjoint(ids[page])
print('Four consecutive worked examples, five inscribed cubes and Lean controls checked.')

from lean_reader import stylesheet
assert (directory/'reader.css').read_text()==stylesheet()
assert cover.index('src="permutations.js?v=') < cover.index('src="models.js?v=')
assert all('href="reader.css?v=' in f.read_text() for f in ids)
for index,tag in enumerate(['.cyclic','.alternating','.lie','.sporadic'],5):
    token,meaning,section=reader['statement']['gloss'][index]
    assert section==1 and token.startswith(tag+' ') and meaning
    assert f'data-word="{index}"' in cover
    assert token in code[reader['statement']['sections'][section][1]]
assert 'data-lean-parallel' in (directory/'history.html').read_text()
print('Shared reader, four class phrases and paired manuscript checked.')
