"""Compile the story's Literature Links into the static reader and public JSONL."""
import json
from pathlib import Path
from lean_reader.literature import jsonl, source_position
from lean_reader.links import compile_page, loads


SITE = 'https://homeowmorphism.com/CFSG-story/'
ROOTS = {'https://github.com/AxiomMath/CFSG-applications': 'unconditional'}
POSITIONS = Path('proofs/literature-positions.json')

# Only name a declaration where the selected terms belong to it. Other
# selections are still unambiguous by module, commit and byte range.
DECLARATIONS = {
    ('statement', 0): 'TauCeti.ClassificationStatement',
    ('statement', 1): 'TauCeti.CFSGIndex.Group',
    ('simple', 0): 'IsSimpleGroup',
    **{(key, 0): 'CFSG.Milestones.cat_native_realization_' + key
       for key in ('cyclic', 'alternating', 'lie', 'sporadic')},
    ('m11', 0): 'CFSG.Sporadic.Mathieu.m11_hyp',
    ('galois', 0): 'CFSGOutsideClean.GaloisMinimalDegree.galois_exact_index',
    ('odd', 0): 'CFSG.Milestones.odd_order_solvable',
    ('hall', 0): 'CFSGOutsideClean.HallPaige.hall_paige',
    ('graph', 0): 'CFSG.Assembly.involutionGraph',
}


def measure_positions(topics, excerpts, files):
    # Measure every displayed excerpt now so authors can add links offline.
    names = {topics[key]['sections'][section][1]: name
             for (key, section), name in DECLARATIONS.items()}
    positions = {}
    for url, code in excerpts.items():
        raw = files[url.split('#')[0]].read_bytes()
        name = names.get(url)
        if name and name.split('.')[-1] not in code:
            raise ValueError(f'Check the declaration name {name} for {url}')
        positions[url] = source_position(raw, url, code, declaration=name)
    return positions


def compile_pages(pages, topics, excerpts, sources, links=None):
    """Route a complete optional companion by URI, without reading any URI as a path."""
    positions = json.loads(POSITIONS.read_text())
    imported = {}
    if links is not None:
        for row in loads(links):
            subject = row.get('subject')
            if not isinstance(subject, list) or len(subject) != 1 or not isinstance(subject[0], dict):
                raise ValueError('Expected one HTML subject in each Literature Links record')
            imported.setdefault(subject[0].get('uri'), []).append(row)
    records, documents = [], {}
    for path, draft in sorted(pages.items()):
        uri = SITE + ('' if path.name == 'index.html' else path.name)
        parallel = [sources['prime3']['url']] if path.name == 'history.html' else []
        rows = imported.pop(uri, []) if links is not None else None
        html, published = compile_page(draft, uri, topics, excerpts, records=rows,
                                       positions=positions, roots=ROOTS, parallel_sources=parallel)
        documents[path] = html.encode()
        records.extend(published)
    if imported:
        raise ValueError(f'Unknown Literature Links page: {next(iter(imported))!r}')
    return documents, jsonl(records).encode()


def verify(pages, topics, excerpts, sources, links):
    """Reconstruct every reader binding from the published file in isolation."""
    pages = {path: path.read_bytes().decode() for path in pages}
    rendered, _ = compile_pages(pages, topics, excerpts, sources, links.decode())
    for path, content in rendered.items():
        if content != pages[path].encode():
            raise ValueError(f'Reader destinations disagree with Literature Links on {path}')
