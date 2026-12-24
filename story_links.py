"""Project settings for the reader's Literature Links export."""
import json
from pathlib import Path
from lean_reader.literature import annotations, jsonl, source_position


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


def export(pages, topics, excerpts, sources):
    positions = json.loads(POSITIONS.read_text())
    records = []
    for path in sorted(pages):
        uri = SITE + ('' if path.name == 'index.html' else path.name)
        parallel = [sources['prime3']['url']] if path.name == 'history.html' else []
        records.extend(annotations(path.read_bytes().decode(), uri, topics, excerpts,
                                   positions=positions, roots=ROOTS, parallel_sources=parallel))
    return jsonl(records).encode()
