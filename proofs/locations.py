"""Resolve external source links for the reader using the pinned Lean and Mathlib."""
import json
import re
from names import ALIASES
from build import SCRIPT, OUTPUT, ROOT, HERE, validate
from lean_reader.locations import resolve_names


def candidates():
    validate()
    index = json.loads((ROOT / 'definitions.json').read_text())
    excerpts = json.loads((ROOT / 'extracts.json').read_text())
    records = json.loads(OUTPUT.read_text()[len(SCRIPT):].rstrip(';\n'))
    # For compiler tokens, keep the exact global name. Reading is a
    # namespace introduced solely to check excerpts without name collisions.
    names = {t[3] for rec in records.values() for t in rec['tokens']
             if t[2] in ('const','keyword') and t[3] and 'Reading.' not in t[3]}
    names.update(ALIASES.values())
    names.update(('absurd','sSup','zpowRec','npowRec','inferInstance','inferInstanceAs','commutator','pCore','Eq.refl','Iff.mp','Iff.mpr','Eq.trans','MulEquiv.map_mul','True','Quot','Lean.Parser.Term.forall','Lean.Parser.Term.depArrow','Lean.Parser.Term.let','Lean.Parser.Term.match','Lean.Parser.Tactic.rfl'))
    # For unelaborated sources, allow only fully spelled global names.
    # Do not guess the namespaces of fields, local variables or abbreviations.
    texts = [v['code'] for v in index['symbols'].values()]
    texts += [v for k, v in excerpts.items() if k not in records]
    for text in texts:
        names.update(re.findall(r"(?<![\w'.])(?:[A-Z][\w']{2,}|[a-z][\w']*_[\w']+|[A-Z]\w*(?:\.[\w']+)+)(?![\w'.])", text))
    names.update(('IsSimpleGroup.comm_iff_isSolvable','inv_smul_eq_iff','lt_top_iff_ne_top','Nat.succ_inj',
                  'Prod.mk.inj','Nat.succ','Nat.zero','OfNat.ofNat','SetLike.coe','Subgroup.map','List.prod',
                  'Add.add','Mul.mul','QuotientGroup.Quotient','RelSeries.length','NeZero.ne','Fin.mk',
                  'Lean.Parser.Tactic.tacticInfer_instance','Lean.Parser.Tactic.tacticRight','Lean.Parser.Tactic.tacticSwap',
                  'Lean.Parser.Tactic.tacticSuffices_','Lean.Parser.Command.derivingClause','Lean.Parser.Command.derivingClasses',
                  'Lean.Parser.Tactic.tacticDecide','Lean.Parser.Term.typeOf','Lean.Parser.Command.infixl'))
    names.update(('Subsemigroup.carrier', 'Finite.intro', 'Subgroup.Normal.conj_mem'))
    return sorted(names - set(index['symbols']) - set(index['aliases']))


def generate():
    links, previews = resolve_names(candidates())
    for key in ('Fact', 'Irreducible', 'Monoid'):
        if key not in links:
            raise SystemExit(f'Missing declaration range for {key}')
    (HERE/'locations.json').write_text(json.dumps(links, ensure_ascii=False, sort_keys=True, indent=1)+'\n')
    (HERE/'signatures.json').write_text(json.dumps(previews, ensure_ascii=False, sort_keys=True, indent=1)+'\n')
    print(len(links), 'external declaration links generated')


if __name__ == '__main__':
    generate()
