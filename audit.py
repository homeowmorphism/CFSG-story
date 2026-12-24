"""Check excerpt order and wording at cited line spans. Uses local copies of the pinned public sources.
python3 -B audit.py --download will retrieve them into a temporary directory.
python3 -B audit.py --cache DIRECTORY uses already downloaded files with the stems below.
This checks transcription and phrase counts. It cannot assess translations or check a Lean proof."""
from pathlib import Path
import argparse, hashlib, json, re, tempfile, urllib.request
from reading import data
from lean_reader import source_slice
from passages import paths
from scope import scopes
from folio import compile_reader
import story_links
spans = {
 'statement': ('TauStatement',54,56), 'unbalanced':('ctu',2458,2467), 'cyclic':('CFSG_classification',4636,4638),
 'alternating':('CFSG_classification',4639,4641),'lie':('CFSG_classification',4642,4645),
 'sporadic':('CFSG_classification',4646,4647),'galois':('GaloisMinimalDegree',28,32),
 'odd':('OO_odd_order_solvable',11,13),'qt':('CLS_QTKE_classification',1874,1879),
 'hall':('HallPaige',69,71),'tutte':('VanDamHaemersGD12',55,58)}
def norm(s):
    return ' '.join(s.split())

def audit_destinations(folder, fetch):
    """Compare the reader's declaration previews with pinned GitHub lines."""
    from proofs.names import with_destinations
    index = with_destinations(json.loads(Path('definitions.json').read_text()))
    files = {}
    for name, link in index['locations'].items():
        url, at = link.split('#L')
        if url not in files:
            filename = folder / (hashlib.sha256(url.encode()).hexdigest() + '.lean')
            if fetch and not filename.exists():
                raw = url.replace('github.com', 'raw.githubusercontent.com').replace('/blob/', '/')
                with urllib.request.urlopen(raw, timeout=40) as response:
                    filename.write_bytes(response.read())
            files[url] = filename.read_text().splitlines()
        lines = files[url]
        assert 0 < int(at) <= len(lines), (name, link)
        assert lines[int(at)-1].strip()[:185] == index['signatures'][name], (name, link)
    print(len(index['locations']), 'declaration previews matched', len(files), 'pinned files.')

def audit(folder, fetch, update_positions=False):
    sources=json.loads(Path('dist/site.js').read_text().split('const sources=')[1].split(';\n',1)[0])
    assert spans.keys()==data.keys()==scopes.keys()
    pairs=0
    for key,(stem,start,end) in spans.items():
        ref,_,eng,snip,gloss=data[key]
        filename=folder/(stem+'.lean')
        url=sources[ref]['url'].split('#')[0].replace('github.com','raw.githubusercontent.com').replace('/blob/','/')
        if fetch and not filename.exists():
            with urllib.request.urlopen(url,timeout=40) as r:
                filename.write_bytes(r.read())
        source=norm(' '.join(filename.read_text().splitlines()[start-1:end]))
        for phrase in snip.replace('{','').replace('}','').replace('&lcub;','{').replace('&rcub;','}').split('…'):
            part=norm(phrase)
            if not part:continue
            assert part in source,(key,part,source)
            source=source.split(part,1)[1]
        marks=lambda t:len(re.findall(r'\{([^}]+)\}',t))
        assert marks(eng)==marks(snip)==len(gloss)>0,key
        pairs+=len(gloss)
        print(key,stem+'.lean',start,end,'OK')
    print(len(spans),'excerpts,',pairs,'phrase pairs. Source transcription checked.')

    extracts=json.loads(Path('extracts.json').read_text())
    files={}
    for link,stored in extracts.items():
        raw,fragment=link.split('#')
        repo=raw.split('/')[4]
        base=raw.split('/')[-1]
        name={'Solution.lean':'proof.lean','CTU_KProper_simple_unbalanced_recognition.lean':'ctu.lean'}.get(base,base)
        if base=='Classification.lean':name='TauStatement.lean' if repo=='TauCeti' else 'classification.lean'
        if repo=='mathlib4':name=paths.get(raw,'MathSimple')+'.lean'
        assert files.setdefault(name,raw)==raw
        url=raw.replace('github.com','raw.githubusercontent.com').replace('/blob/','/')
        filename=folder/name
        if fetch and not filename.exists():
            with urllib.request.urlopen(url,timeout=40) as r:filename.write_bytes(r.read())
        assert stored==source_slice(filename.read_text(),link),link
    print(len(extracts),'source ranges matched',len(files),'pinned files.')
    topics, excerpts = compile_reader(sources, sources['core']['url'])
    pinned = {url: folder/name for name, url in files.items()}
    positions = story_links.measure_positions(topics, excerpts, pinned)
    if update_positions:
        story_links.POSITIONS.write_text(json.dumps(positions, indent=2, sort_keys=True) + '\n')
    assert positions == json.loads(story_links.POSITIONS.read_text()), 'Stale Literature Links positions'
    pages = list(Path('dist').glob('*.html'))
    if not update_positions:
        story_links.verify(pages, topics, excerpts, sources, Path('dist/literature-links.jsonl').read_bytes())
    # Resolve the published targets to explicit modules, ranges and transcriptions
    # even when the input supplied just a declaration or omitted the snippet.
    _, export = story_links.compile_pages({p: p.read_bytes().decode() for p in pages},
                                          topics, excerpts, sources)
    selections = 0
    for line in export.splitlines():
        obj = json.loads(line)['object'][0]
        loc = obj['location']
        root = story_links.ROOTS.get(obj['uri'], '')
        module = loc['module'].replace('.', '/') + '.lean'
        path = root + '/' + module if root else module
        raw = pinned[f"{obj['uri']}/blob/{obj['version']}/{path}"].read_bytes()
        if 'bytes' in loc:
            a, b = loc['bytes']
            assert raw[a:b].decode().replace('\r\n', '\n').replace('\r', '\n') == obj['transcription'], obj
            selections += 1
        else:
            a, b = loc['lines']
            assert 1 <= a <= b <= len(raw.splitlines()), obj
    print(selections, 'Literature Links phrase selections matched pinned source bytes.')
    import definitions
    for stem,path in definitions.sources().items():
        filename=folder/(stem+'.lean')
        if fetch and not filename.exists():
            url=path.replace('github.com','raw.githubusercontent.com').replace('/blob/','/')
            with urllib.request.urlopen(url,timeout=40) as r:filename.write_bytes(r.read())
    index=definitions.build(folder)
    assert index==json.loads(Path('definitions.json').read_text())
    print(len(index['symbols']),"source destinations checked against pinned files.")
    from proofs.binders import scopes as binder_scopes
    binders=binder_scopes()
    for stem,path in definitions.sources().items():
        if path not in binders:continue
        text=(folder/(stem+'.lean')).read_text().splitlines()
        for _,at,names,line in binders[path]:
            assert text[at-1].strip()==line,(stem,at,names)
    print(sum(map(len,binders.values())),"binder previews matched their pinned lines.")
if __name__=='__main__':
    opts=argparse.ArgumentParser()
    opts.add_argument('--download',action='store_true')
    opts.add_argument('--update-positions', action='store_true', help='refresh Literature Links byte positions')
    opts.add_argument('--destinations', action='store_true', help='also check external Lean declaration lines')
    opts.add_argument('--cache',type=Path)
    args=opts.parse_args()
    if not args.cache and not args.download:opts.error('Specify a source cache or request downloads')
    if args.cache and args.download:args.cache.mkdir(exist_ok=True,parents=True)
    with tempfile.TemporaryDirectory() as tmp:
        audit(args.cache or Path(tmp),args.download,args.update_positions)
        if args.destinations:
            audit_destinations(args.cache or Path(tmp), args.download)
