"""Names and roles follow the Axiom announcement and the pinned project record."""
from html import escape

core_authors = ['Dean Cureton', 'Vasily Ilin', 'Bhavik Mehta', 'Niels Voss']
roles = {
    'Mathematics and engineering': ['Dean Cureton', 'Bhavik Mehta', 'Kenny Lau', 'Ashvin A. Swaminathan'],
    'Mathematics': ['Colin Defant', 'Brian Nugent', 'Ken Ono', 'Jesse Thorner'],
    'Engineering': [
        'Vasily Ilin', 'Niels Voss', 'Rafael Cabral', 'Erik Gregory', 'Aaron Hill',
        'Qinheping Hu', 'Dustin Jamner', 'Albert Jiang', 'Tadeusz Jordan', 'Andranik Kurghinyan',
        'Jonathan Laurent', 'David Liang', 'Jannis Limperg', 'Simon Mahns', 'Connor Olson',
        'Eric Paul', 'Dhruv Rajan', 'Karun Ram', 'Charlie Ray', 'Ho Chung Siu',
        'Aleksey Tsaplin', 'Chenkai Wang'],
    'Principal investigator': ['Letong Hong']
}
maintainers = ['Niels Voss', 'Vasily Ilin', 'Dean Cureton']
advisers = ['Richard Lyons', 'Ronald Solomon', 'Robert Guralnick', 'Daniel Nakano', 'Pham Tiep', 'Gernot Stroth']

def names(people):
    return ', '.join(people[:-1]) + ' and ' + people[-1] if len(people)>1 else people[0]

def credits():
    rows = ''.join(f'<dt>{job}</dt><dd>{escape(names(people))}</dd>' for job, people in roles.items())
    return f'''<section id="contributors">
<h2>Who formalized the classification?</h2>
<p>In its October 2026 account, Axiom names <b>{names(core_authors)}</b> as the four core contributors. Its project record lists 31 authors. The roles below follow the announcement, which also identifies Ken Ono as founding mathematician.[[axiom26 team]]</p>
<dl class="catalog">{rows}</dl>
<p><b>Mathematical advice.</b> The project record thanks {names(advisers)}. It lists {names(maintainers)} as the maintainers of this revision.[[team]]</p>
<p><b>Earlier work in Lean.</b> The Tau Ceti contributors wrote the statement the team set out to prove. Axiom built on Lean and Mathlib, incorporating work from <a href="https://github.com/Qiuzhen-CFSG/CFSG">Qiuzhen-CFSG</a>, <a href="https://github.com/norbsvr/BrauerInduction">BrauerInduction</a> and <a href="https://github.com/yawara/odd-order">odd-order</a>. The record also thanks the authors of GAP and the ATLAS of Finite Group Representations. The <a href="#reading">source notices</a> give individual credits for the Lean and Mathlib excerpts.[[tau team core axiom26]]</p>
<p><b>The written proof.</b> The history follows a few of the more than a hundred mathematicians who contributed. Axiom followed the first generation of proofs for most of its formalization. For its proof map, it drew on the books of Daniel Gorenstein, Richard Lyons, Ronald Solomon and Inna Capdeboscq. The project maintains a <a href="https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/docs/references.bib">bibliography of the underlying mathematics</a>.[[sol axiom26]]</p>
<p><b>Group data.</b> The <a href="https://brauer.maths.qmul.ac.uk/Atlas/">ATLAS of Finite Group Representations</a> credits Robert Wilson, Peter Walsh, Jonathan Tripp, Ibrahim Suleiman, Stephen Rogers, Richard Parker, Simon Norton, Simon Nickerson, Steve Linton, John Bray and Rachel Abbott. Its tables supply the two permutations and the starting block in the <a href="index.html#sporadic">Mathieu example</a>.[[m11 witt]]</p></section>'''
