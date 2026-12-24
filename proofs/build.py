"""The story's choices of Lean examples and one deliberately weaker assumption."""
import argparse
import json
from pathlib import Path
import sys

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
if __name__ == '__main__' or not __package__:
    sys.path.insert(0, str(ROOT))
from lean_reader.checks import CheckPlan, SCRIPT

OUTPUT = ROOT / 'dist/lean-annotations.js'
VARIANT = 'nonzero'


def plan():
    excerpts = json.loads((ROOT / 'extracts.json').read_text())
    contexts = json.loads((ROOT / 'live-contexts.json').read_text())
    cyclic, = [url for url in contexts if excerpts[url].startswith('theorem cat_native_realization_cyclic (')]
    variants = {cyclic: dict(
        key=VARIANT, original='[Fact p.Prime]', replacement='[NeZero p]',
        expected='Fact (Nat.Prime p)', label='Try p ≠ 0 instead', restore='Restore prime p',
        message='Lean needs Fact (Nat.Prime p)',
        hint='Take p = 6. The group is finite. But 0, 2 and 4 form a proper nontrivial normal subgroup, so the group is no longer simple.',
        prompt='This change leaves a gap. Replace [NeZero p] with [Fact p.Prime] to repair the proof.')}
    return CheckPlan(excerpts, contexts, variants)


def validate():
    return plan().validate(OUTPUT)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('subverso', type=Path)
    parser.add_argument('--jobs', type=int, default=2)
    args = parser.parse_args()
    plan().build(args.subverso, OUTPUT, args.jobs)
