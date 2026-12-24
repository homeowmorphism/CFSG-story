"""Verify the vendored toolkit snapshot. Pass --update to import a new snapshot."""
from argparse import ArgumentParser
from hashlib import sha256
from pathlib import Path
import json

ROOT = Path(__file__).resolve().parent
MANIFEST = ROOT / 'reader-version.json'


def snapshot(toolkit):
    files = {p.relative_to(toolkit).as_posix():p for p in (toolkit / 'lean_reader').iterdir()
             if p.suffix in {'.py', '.js', '.css', '.lean'}}
    files['lean_reader/live/lean-live.js'] = toolkit / 'live/lean-live.js'
    files['dist/permutations.js'] = toolkit / 'permutations.js'
    return {name:src.read_bytes() for name,src in sorted(files.items())}


def verify(toolkit=None, update=False):
    if update or toolkit:
        data = snapshot(toolkit or ROOT.parent / 'lean-reader-toolkit')
        if update:
            for name, content in data.items():
                if not (ROOT/name).exists() or (ROOT/name).read_bytes() != content:
                    (ROOT/name).parent.mkdir(exist_ok=True,parents=True)
                    (ROOT/name).write_bytes(content)
            hashes = {name:sha256(content).hexdigest() for name,content in data.items()}
            MANIFEST.write_text(json.dumps(hashes, indent=2) + '\n')
    expected = json.loads(MANIFEST.read_text())
    changed = [name for name, h in expected.items() if not (ROOT/name).exists()
               or sha256((ROOT/name).read_bytes()).hexdigest() != h]
    if changed:
        raise ValueError(f'Reader snapshot differs in {changed}. Review before importing updates.')
    if toolkit and {name:sha256(x).hexdigest() for name,x in data.items()} != expected:
        raise ValueError('Toolkit differs from the bundled version')
    return len(expected)


if __name__ == '__main__':
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('--toolkit', type=Path)
    parser.add_argument('--update', action='store_true')
    options = parser.parse_args()
    print(verify(options.toolkit, options.update), 'toolkit files verified')
