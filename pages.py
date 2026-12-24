"""Package the current site locally or publish the committed site. Only --publish pushes a branch."""
from html import escape
from io import BytesIO
import argparse
import os
import shutil
from pathlib import Path
import subprocess
import tempfile
from zipfile import ZipFile


def git(*args, **kwargs):
    return subprocess.check_output(['git', *args], text=True, **kwargs).strip()


def export(target, *, committed=True):
    if committed:
        bundle = subprocess.check_output(['git', 'archive', '--format=zip', 'HEAD:dist'])
        with ZipFile(BytesIO(bundle)) as archive:
            archive.extractall(target)
    else:
        # Unpacked source distributions need no .git directory for local export.
        for path in Path('dist').rglob('*'):
            if path.is_symlink():
                raise SystemExit(f'Remove the symbolic link before packaging: {path}')
        shutil.copytree('dist', target, ignore=shutil.ignore_patterns('.*', '__pycache__'))
    (target / '.nojekyll').touch()
    # GitHub Pages ignores _redirects. Preserve old links under the project path.
    redirects = target / '_redirects'
    for rule in redirects.read_text().splitlines():
        old, new, status = rule.split()
        path, fragment = new.split('#')
        chapter = (path.lstrip('/') or 'index') + '.html'
        assert status == '302' and f'id="{fragment}"' in (target / chapter).read_text()
        page = target / old.lstrip('/')
        if page.suffix != '.html':
            page = page / 'index.html'
            page.parent.mkdir(exist_ok=True)
        href = escape(os.path.relpath(target / chapter, page.parent) + '#' + fragment)
        page.write_text(f'<!doctype html><html lang="en"><meta charset="utf-8">'
                        f'<title>CFSG-story</title><meta name="robots" content="noindex">'
                        f'<meta http-equiv="refresh" content="0;url={href}">'
                        f'<a href="{href}">Continue to CFSG-story</a></html>\n')
    redirects.unlink()
    files = [p for p in target.rglob('*') if p.is_file()]
    print(f'{len(files)} files, {sum(p.stat().st_size for p in files):,} bytes')


def publish(target):
    if git('status', '--porcelain', '--', 'dist'):
        raise SystemExit('Commit your built site before publishing.')
    # Build the public tree in an isolated index without switching the source checkout.
    env = dict(os.environ, GIT_INDEX_FILE=str(target.parent / 'index'),
               GIT_DIR=git('rev-parse', '--absolute-git-dir'), GIT_WORK_TREE=str(target))
    git('add', '-f', '.', env=env, cwd=target)
    tree = git('write-tree', env=env, cwd=target)
    branch = 'refs/heads/gh-pages'
    remote = git('ls-remote', '--heads', 'origin', branch)
    parents = []
    if remote:
        git('fetch', 'origin', branch)
        parent = git('rev-parse', 'FETCH_HEAD')
        if git('rev-parse', parent + '^{tree}') == tree:
            print('The published tree is current.')
            return
        parents = ['-p', parent]
    commit = git('commit-tree', tree, *parents, '-m', 'Publish CFSG-story ' + git('rev-parse', '--short', 'HEAD'))
    subprocess.run(['git', 'push', 'origin', commit + ':' + branch], check=True)


if __name__ == '__main__':
    args = argparse.ArgumentParser(description=__doc__)
    action = args.add_mutually_exclusive_group()
    action.add_argument('--publish', action='store_true')
    action.add_argument('--zip', type=Path, help='Write a portable copy of just the website')
    opts = args.parse_args()
    os.chdir(Path(__file__).resolve().parent)
    with tempfile.TemporaryDirectory() as directory:
        target = Path(directory).resolve() / 'site'
        export(target, committed=not opts.zip)
        if opts.zip:
            with ZipFile(opts.zip, 'w', compression=8) as z:
                for file in sorted(target.rglob('*')):
                    if file.is_file():
                        z.write(file, file.relative_to(target))
        if opts.publish:
            publish(target)
