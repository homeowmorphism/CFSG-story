"""The searchable source index at the end of the bibliography."""
from pathlib import Path
from html import escape

def library(core):
    repo=core.replace('/tree/','/blob/')
    files=Path('milestones.txt').read_text().splitlines()
    directory=''.join(f'<li><a target="_blank" rel="noopener" href="{repo}/CFSG/Milestones/{escape(f)}">{escape(f)}</a></li>' for f in files)
    return '''<section id="library"><h2>Lean source index</h2>
<p>The '''+str(len(files))+''' files below come from the top level of <a href="'''+core+'''/CFSG/Milestones">CFSG/Milestones</a> at revision b74053f. Axiom’s live <a href="https://cfsg.axiommath.ai/proof-map">dependency graph</a> covers the wider project.[[core map]]</p>
<label for="searchproof">Find a source file</label><input id="searchproof" type="search" placeholder="Try Solomon, Monster or odd order">
<output id="filecount" aria-live="polite"></output><ul id="librarylist">'''+directory+'''</ul></section>'''
