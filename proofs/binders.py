"""Scope information for declarations whose binders precede the quoted lines."""
# Keyed by the cache names audited in definitions.sources(). Each mapping
# gives the first applicable source line, the binding line, and the names.
BINDINGS = {
 'TauStatement': [(50,50,'u v')], 'MathSimple': [(28,28,'G')],
 'Reduction': [(12,12,'C'),(58,58,'hodd hab'),(59,59,'hdisc hlow hdich'),
     (60,60,'hcomp hqt hr3'),(61,61,'hle G'),(63,63,'hcomm'),(66,66,'heven'),
     (75,75,'ht'), (81,81,'hodd hab'),(82,82,'hdisc hlow hdich'),(83,83,'hcomp hqt hr3'),
     (84,84,'hle G'),(89,89,'n ih'),(90,90,'G hn'),(92,92,'K L hKtop hsimp')],
 'HallPaige':[(56,56,'u')], 'proof':[(8,8,'u')], 'Lagrange':[(24,24,'α')],
 'CyclicSub':[(30,30,'G')], 'GroupSub':[(62,62,'G'),(407,407,'H'),(649,649,'H'),(668,668,'g')],
 'MulEquiv':[(40,40,'M N')], 'AltGroup':[(67,67,'α')], 'AltSimple':[(102,102,'α')],
 'PowerOrder':[(47,47,'G'),(50,50,'x n'),(514,514,'p')],
 'Centralizer':[(22,22,'G')], 'GIndex':[(50,50,'G H'), (947,947,'G X x')],
 'OrbitStab':[(34,34,'G X')], 'ConjAct':[(39,39,'G')], 'LinearMap':[(61,61,'u v w')],
 'KCore':[(8,8,'u'),(14,14,'C')], 'JordanHolder':[(159,159,'X')],
 'Simple':[(11,11,'n G D a b')], 'LPrelude':[(24,24,'u')], 'LCore':[(21,21,'u')],
 'EquivDefs':[(62,62,'α β')], 'TypeTags':[(35,35,'α')], 'MathCard':[(31,31,'α β')],
 'MathCyclic':[(48,48,'α')]
}

def scopes():
    import json
    from pathlib import Path
    from definitions import sources
    paths = sources()
    lines = json.loads(Path(__file__).with_name('binder-lines.json').read_text())
    return {paths[stem]:[[start, at, names, lines[stem][str(at)]] for start, at, names in rows]
            for stem, rows in BINDINGS.items()}
