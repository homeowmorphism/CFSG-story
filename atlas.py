"""Generate ordinary linked documents, footnotes and a portable citation index."""
import sys
sys.dont_write_bytecode=True
from pathlib import Path
from html import escape,unescape
import story_links
import argparse
import json,re,hashlib
out=Path("dist")
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--links', type=Path, help='Bind the four pages from a complete Literature Links file')
args = parser.parse_args()
imported_links = args.links.read_text(encoding='utf-8') if args.links else None
drafts = {}
sources={}
def ref(key,author,title,info,url):
    sources[key]=dict(n=len(sources)+1,author=author,title=title,info=unescape(info),url=url)
ref('cameron','Peter J. Cameron','Groups','Encyclopaedia of Design Theory, Queen Mary University of London, 4 June 2003. Theorems 2, 4–6 on subgroup orders, quotients, composition factors and classification.','https://webspace.maths.qmul.ac.uk/l.h.soicher/designtheory.org/library/encyc/topics/groups.html')
ref('smith','Stephen D. Smith','Applying the Classification of Finite Simple Groups: A User’s Guide','Author’s draft submitted to the AMS, 12 September 2017. Theorem 1.0.2 and footnote 2, §§1.1–1.3, especially pp. 4–5 and Remark 1.3.18 on p. 16. Chapter 2 outlines the proof, especially pp. 29–32.','https://homepages.math.uic.edu/~smiths/book.pdf')
ref('asch','Michael Aschbacher','The Status of the Classification of the Finite Simple Groups','Notices of the AMS 51 (2004), 736–740. An account by one of the authors of the quasithin proof. See pp. 737–739 for the strategy and the gap.','https://www.math.unipd.it/~tonolo/didattica/Algebra%2B2/aschbacher.pdf')
ref('sol','Ronald Solomon','The Classification of Finite Simple Groups: A Progress Report','Notices of the AMS 65 (2018), 646–651. DOI 10.1090/noti1689. A participant’s account of the revision project, with examples on pp. 647–648.','https://doi.org/10.1090/noti1689')
ref('periodic','Ivan Andrus','The Periodic Table of Finite Simple Groups','2012. See the notes on exceptional isomorphisms and the treatment of the Tits group. Hosted by Harvard University.','https://people.math.harvard.edu/~ctm/links/math/periodic-table.pdf')
ref('conventions','R. A. Wilson and collaborators','Sporadic groups','ATLAS of Finite Group Representations. The introduction distinguishes the 26 sporadics from the index-two Tits group.','https://brauer.maths.qmul.ac.uk/Atlas/spor/')
ref('cay','Matthew Macauley','Five families of groups','Clemson University, Math 4120, spring 2014, slides 32–34. Cayley diagrams of the rotation groups of Platonic solids.','https://www.math.clemson.edu/~macaule/classes/s14_math4120/s14_math4120_lecture-05-handout.pdf#page=33')
for k,t,u,detail in [('a5','A₅','1/A5','the 60 rotations and the isomorphisms with PSL₂(4) and PSL₂(5)'),('gl','GL₃(𝔽₂)','163/GL%283%2C2%29','the isomorphism with PSL₂(7) and the order 168')]:
    ref(k,'Tim Dokchitser',t,'GroupNames, University of Bristol. See the order, properties and aliases for '+detail+'.','https://people.maths.bris.ac.uk/~matyd/GroupNames/'+u+'.html')
sources['a5']['url']=sources['a5']['url'].replace('people.maths','www.people.maths')
for k,t,u,detail in [('m11','Mathieu group M₁₁','spor/M11/','Standard generators in the natural action and group order.'),('witt','M₁₁ on eleven points','v3/permrep/M11G1-p11B0','Representation M11G1-p11B0. The notes give the base block, the orbit construction and the Steiner property.'),('tits','Exceptional group ²F₄(2)′','exc/TF42/','The Tits group and its index-two extension.'),('monster','Monster group M','spor/M/','Order, representations and construction data.')]:
    ref(k,'R. A. Wilson and collaborators',t,'ATLAS of Finite Group Representations, Queen Mary University of London. '+detail,'https://brauer.maths.qmul.ac.uk/Atlas/'+u)
ref('letter','Évariste Galois','Œuvres mathématiques','Journal de mathématiques pures et appliquées, series 1, 11 (1846), 381–444. Letter of 29 May 1832 to Auguste Chevalier, especially pp. 413–416. Posthumous publication.','https://www.numdam.org/item/JMPA_1846_1_11__381_0/')
ref('dupuy','Paul Dupuy','La vie d’Évariste Galois','Annales scientifiques de l’École normale supérieure, series 3, 13 (1896), 197–266. Portrait history, p. 198 and p. 248 n. 1.','https://doi.org/10.24033/asens.427')
for key,t,info in [('Galois','Évariste Galois','Family, manuscripts and posthumous publication, final paragraphs.'),('Mathieu_Emile','Émile Mathieu','The thesis, transitive groups and the 1873 paper.'),('Jordan','Camille Jordan','His engineering career and the 1870 Traité.'),('Lie','Marius Sophus Lie','Paris in 1870, the arrest and collaboration with Engel.'),('Holder','Otto Hölder','From engineering to group theory and the 1889 paper on composition factors.')]:
    ref(key,'J. J. O’Connor and E. F. Robertson',t,'MacTutor History of Mathematics Archive, University of St Andrews. '+info,'https://mathshistory.st-andrews.ac.uk/Biographies/'+key+'/')
ref('feit','Leonard L. Scott and Ronald Solomon','Walter Feit, 1930–2004','National Academy of Sciences, Biographical Memoirs (2021), pp. 2–4 and 6–7. The Chicago library anecdote, the length estimate and Curtis’s recollections.','https://www.nasonline.org/wp-content/uploads/2024/06/feit-walter.pdf#page=2')
ref('odd','Walter Feit and John G. Thompson','Solvability of groups of odd order','Pacific Journal of Mathematics 13 (1963), 775–1029. DOI 10.2140/pjm.1963.13.775. Main theorem and acknowledgments, p. 775.','https://msp.org/pjm/1963/13-3/pjm-v13-n3-p01-s.pdf#page=2')
ref('gor','Michael Aschbacher','Daniel Gorenstein, 1923–1992','National Academy of Sciences, Biographical Memoirs (2016), pp. 3–4 and 11–12. The Chicago program, Rutgers and the revision project.','https://www.nasonline.org/wp-content/uploads/2024/06/gorenstein-daniel.pdf#page=3')
ref('qt','Michael Aschbacher and Stephen D. Smith','The Classification of Quasithin Groups','AMS Mathematical Surveys and Monographs 111–112 (2004). Authors’ submission manuscript of 1 March 2004. See the acknowledgments on pp. xiii–xiv and the introduction to volume I.','https://homepages.math.uic.edu/~smiths/papers/quasithin/quasithin.pdf#page=10')
ref('norton','Leonard Soicher','Simon and the Monster','Simon Norton Lecture, London Institute for Mathematical Sciences, 12 February 2025. Slides 10–13 on the early evidence, Norton’s thesis and the published construction.','https://webspace.maths.qmul.ac.uk/l.h.soicher/simonandthemonster.pdf#page=11')
ref('ax','Axiom','Beyond the Classification: What the CFSG Corpus Unlocks','16 November 2026. Project report on thirty applications. See the three case studies and the qualification at the end of the Hall–Paige section.','https://axiommath.ai/research/beyond-the-classification-what-the-cfsg-corpus-unlocks/')
core='https://github.com/AxiomMath/CFSG/tree/b74053fde8c09f763d5537cedc5270ef8a8676b0'
tau='https://github.com/TauCetiProject/TauCeti/blob/d91980bdc255e6e50506be147ad9bcb88eb9fcc0/TauCeti/GroupTheory/SpecificGroups/CFSG/Classification.lean#L52-L56'
sha='15cab20add0a9f7ebe69fa8907e8b8f20267049f'
apps='https://github.com/AxiomMath/CFSG-applications/'
ref('tau','TauCeti Project','Classification.lean','Revision d91980b, as pinned in the CFSG manifest. Lines 41–45 interpret the four branches of the index. Lines 52–56 define ClassificationStatement.',''+tau)
ref('core','AxiomMath','Classification of Finite Simple Groups in Lean','Lean 4 source repository. README at revision b74053f, the version used by the applications below.',core)
ref('apps','AxiomMath','CFSG-applications','Source snapshot 15cab20, 6 December 2026. The README distinguishes conditional proofs from their corpus-backed versions, names the authors of the underlying results and gives build instructions.',apps+'tree/'+sha)
for key,t,f,n,detail in [('galcode','GaloisMinimalDegree.lean','GaloisMinimalDegree',16,'The finite-field extension and exact prime indices, lines 16 and 28.'),('hpcode','HallPaige.lean','HallPaige',69,'The equivalence for complete mappings, line 69. See also the imports and the source note on lines 63–68.'),('tcode','VanDamHaemersGD12.lean','VanDamHaemersGD12',55,'The spectrum and the identification of the Tutte graph, lines 18–58. The source note cites van Dam and Haemers (2003), Table 4, GD(1,2).')]:
    ref(key,'AxiomMath',t,'CFSG-applications, unconditional/CFSGOutsideClean, revision 15cab20. '+detail,apps+'blob/'+sha+'/unconditional/CFSGOutsideClean/'+f+'.lean#L'+str(n))
ref('result','AxiomMath','Comparator/Solution.lean','CFSG, revision b74053f, lines 10–13. The proof entry point for the classification proposition.',core.replace('/tree/','/blob/')+'/Comparator/Solution.lean#L10-L13')
ref('bray','John N. Bray, Qi Cai, Peter J. Cameron, Pablo Spiga and Hua Zhang','The Hall–Paige conjecture, and synchronization for affine and diagonal groups','arXiv:1811.12671, §2, especially Theorem 2.1, on the criterion and the sporadic case. Journal of Algebra (2020), DOI 10.1016/j.jalgebra.2019.02.025.','https://arxiv.org/pdf/1811.12671#page=4')
ref('tutte','Eric W. Weisstein','Tutte 12-Cage','MathWorld, Wolfram Research. Parameters, spectrum and LCF sequence for the drawing, attributed there to Polster (1998).','https://mathworld.wolfram.com/Tutte12-Cage.html')
ref('spectrum','Edwin R. van Dam and Willem H. Haemers','Which graphs are determined by their spectrum?','Linear Algebra and its Applications 373 (2003), 241–272. Table 4, entry GD(1,2), as identified in the Lean source and its documentation.','https://doi.org/10.1016/S0024-3795(03)00483-X')
from reading import prepare,diptych
from lean_reader import bundle, stylesheet, live_script
from folio import compile_reader,mark_proofs,aside,opener
prepare(ref,core,apps,sha)
ref('axiom26','Axiom','Formalizing the Enormous Theorem','26 October 2026. Primary project account. See the October chronology, the discussion of the Unbalanced Group Theorem, and the section on connecting the proof.','https://axiommath.ai/research/the-enormous-theorem-formalized/')
ref('ugt','Axiom Math','The Unbalanced Group Theorem','Hexagon preprint 2610.00575v1 (2026). See the example following Theorem 1.7, Theorem 2.3, Remark 9.5 and the acknowledgments. The PDF uses a collective byline. The catalogue credits Colin Defant and Ken Ono.','https://hexagonmath.org/pdf/2610.00575v1')
ref('ugtcode','AxiomMath','CTU_KProper_simple_unbalanced_recognition.lean','CFSG/Milestones at revision b74053f. See the two closing declarations, especially the hypotheses and the two alternatives in the conclusion.',core.replace('/tree/','/blob/')+'/CFSG/Milestones/CTU_KProper_simple_unbalanced_recognition.lean#L2458-L2480')
ref('map','Axiom','CFSG in Lean','Interactive proof map. The milestones and bibliography can be searched on the project site. This live resource may differ from the fixed source revisions cited here.','https://cfsg.axiommath.ai/proof-map')
ref('graphdef','AxiomMath','Defs.lean','The commuting graph on involutions, lines 35–36. CFSG, b74053f.',core.replace('/tree/','/blob/')+'/CFSG/Assembly/Defs.lean#L35-L36')
ref('discsource','AxiomMath','Disconnected.lean','Recognition in the disconnected case, lines 65–75. CFSG, b74053f.',core.replace('/tree/','/blob/')+'/CFSG/Assembly/Disconnected.lean#L65-L75')
ref('reduction','AxiomMath','Reduction.lean','Case analysis, lines 58–79, and strong induction, lines 81–98. CFSG, b74053f.',core.replace('/tree/','/blob/')+'/CFSG/Assembly/Reduction.lean#L58-L98')
ref('worked','Christina Areizaga Barbieri, Dana Miller-Cotto, Sarah N. Clerjuste and Kamal Chawla','A Meta-analysis of the Worked Examples Effect on Mathematics Performance','Educational Psychology Review 35 (2023), article 11. See the abstract, Discussion and Limitations. DOI 10.1007/s10648-023-09745-1.','https://doi.org/10.1007/s10648-023-09745-1')
ref('hyper','Diana DeStefano and Jo-Anne LeFevre','Cognitive load in hypertext reading: A review','Computers in Human Behavior 23 (2007), 1616–1641. See the discussion of prior knowledge and graphical overviews and the conclusions. DOI 10.1016/j.chb.2005.08.012.','https://doi.org/10.1016/j.chb.2005.08.012')
ref('simpledef','Aaron Anderson','Simple groups','Mathlib, Subgroup/Simple.lean, revision fc4f59e, lines 35–39. Formal definition of IsSimpleGroup.','https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/Subgroup/Simple.lean#L35-L39')
ref('manifest','AxiomMath','Dependency manifest','Pinned revisions of Mathlib and TauCeti used in CFSG, revision b74053f.',core.replace('/tree/','/blob/')+'/lake-manifest.json')
ref('links','Gemma Fitzsimmons, Mark J. Weal and Denis Drieghe','The impact of hyperlinks on reading text','PLOS ONE 14 (2019), e0210900. Experiments 1–3 on color, skipping and rereading.','https://doi.org/10.1371/journal.pone.0210900')
ref('signs','Kate Moran','Flat UI Elements Attract Less Attention and Cause Uncertainty','Nielsen Norman Group, 3 September 2017. Comparative eye-tracking study of nine pairs of pages.','https://www.nngroup.com/articles/flat-ui-less-attention-cause-uncertainty/')
ref('color','W3C Web Accessibility Initiative','Understanding the use of color','WCAG 2.2, success criterion 1.4.1. See also the minimum size of controls in 2.5.8.','https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html')
ref('narrative','Raymond A. Mar, Jingyuan Li, Anh T. P. Nguyen and Cindy P. Ta','Memory and comprehension of narrative versus expository texts: A meta-analysis','Psychonomic Bulletin &amp; Review 28 (2021), 732–749. Table 3 and the discussion of publication bias. DOI 10.3758/s13423-020-01853-1.','https://link.springer.com/article/10.3758/s13423-020-01853-1')
ref('struggle','Xiaodong Lin-Siegler, Janet N. Ahn, Jondou Chen, Fu-Fen Anny Fang and Myra Luna-Lucero','Even Einstein Struggled: Effects of Learning About Great Scientists’ Struggles on High School Students’ Motivation to Learn Science','Journal of Educational Psychology 108 (2016), 314–328. Study design and science grades, pp. 317–322. DOI 10.1037/edu0000092.','https://doi.org/10.1037/edu0000092')
ref('liveweb','Lean community','Lean Web','Open-source editor and server for the Live Lean playground. The User Manual describes the project and code arguments.','https://github.com/leanprover-community/lean4web')
ref('acount','Michael Harris','Simplicity of A₅','Columbia University, GU4041 lecture slides, 11 April 2020. Conjugacy classes and the divisibility argument, slide 26.','https://www.math.columbia.edu/~harris/website/content/2-courses1/mathematics-gu4041-spring-2020/simplicity-of-a5.pdf#page=26')
ref('cohen','Arjeh M. Cohen and Jacques Tits','On generalized hexagons and a near octagon whose lines have three points','European Journal of Combinatorics 6 (1985), 13–27. The order-two case up to duality.','https://research.tue.nl/en/publications/on-generalized-hexagons-and-a-near-octagon-whose-lines-have-three/')
from credits import credits
ref('judson','Thomas W. Judson','Abstract Algebra: Theory and Applications','2012 edition, §4.1, p. 60. The subgroup generated by 2 in the residues modulo 6. The side-by-side walk with seven positions is our comparison.','https://www.math.colostate.edu/~pries/467/Judson12.pdf#page=70')
ref('cuypers','Hans Cuypers','The Mathieu groups and their geometries','Lecture notes, section on the small Mathieu groups. Construction of the 4-(11, 5, 1) design and its symmetries. The numbering used here follows the ATLAS.','https://hansc.win.tue.nl/mathieu.pdf#page=15')
ref('segments','Günter Daniel Rey, Maik Beege, Steve Nebel, Maria Wirzberger, Tobias H. Schmitt and Sascha Schneider','A Meta-analysis of the Segmenting Effect','Educational Psychology Review 31 (2019), 389–419. DOI 10.1007/s10648-018-9456-4.','https://link.springer.com/article/10.1007/s10648-018-9456-4')
ref('wittdesign','Thomas Beth, Dieter Jungnickel and Hanfried Lenz','Witt designs and Mathieu groups','Design Theory, chapter IV, Cambridge University Press. The introduction credits the independent constructions of Carmichael (1937) and Witt (1938). DOI 10.1017/CBO9780511549533.004.','https://doi.org/10.1017/CBO9780511549533.004')
ref('cubes','Michael Artin, with notes by Andrew Lin','18.701: Algebra I','MIT, fall 2018. The icosahedral group, its conjugacy classes and its action on the five cubes of the dual dodecahedron.','https://web.stanford.edu/~lindrew/18.701.pdf#page=49')
ref('cycles','Matthew Macauley','Lecture 1.2: Group actions','Clemson University, Math 8510, fall 2018. The symmetric group, disjoint cycles, omitted fixed points and composition from right to left.','https://www.math.clemson.edu/~macaule/classes/f18_math8510/slides/f18_math8510_lecture-groups-02_h.pdf#page=2')
def cite(keys):
    return '<sup class="notes">'+''.join(f'<a href="references.html#{k}" data-note="{k}" title="{escape(sources[k]["title"])}" aria-label="Source {sources[k]["n"]}">[{sources[k]["n"]}]</a>' for k in keys.split())+'</sup>'
book='<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round" aria-hidden="true"><path d="M12 6C9 4 5 3.8 2 4.4v14c3-.6 7-.4 10 1.6 3-2 7-2.2 10-1.6v-14C19 3.8 15 4 12 6V20"/></svg>'
brand='<a class="brand" href="index.html"><img width="45" height="45" src="assets/seal.svg" alt="">homeowmorphism</a>'
sections=[('index','The Classification'),('history','History'),('map','The proof'),('references',book+'References')]
groups=[('cyclic','Cyclic groups','C<sub>p</sub>','Prime order','The seven residues with arrows adding one'),('alternating','Alternating groups','A<sub>n</sub>','n ≥ 5','Sixty vertices on a truncated icosahedron'),('lie','Groups of Lie type','X<sub>r</sub>(q)','16 families','Seven points and seven lines of the Fano plane'),('sporadic','Sporadic groups','M<sub>11</sub> to 𝕄','26 exceptions','Eleven points with one block of five joined')]
def section(title):
    return '<h2 class="section"><i></i>'+title+'<i></i></h2>'
from levels import calculation
def groupgrid():
    return '<div class="families">'+''.join(
        f'<a class="family {k}" href="#{k}"><img src="assets/{k}.svg" alt="" width="190" height="157"><h3><span>{t}</span><span class="jump-arrow" aria-hidden="true">↓</span></h3><div class="math">{f} <span>·</span> {num}</div></a>'
        for k,t,f,num,alt in groups)+'</div>'

def next_page(name,title):
    label='References' if name=='references' else dict(sections)[name]
    return f'<a href="{name}.html" class="next-chapter"><span class="eyebrow">Next · {label}</span><span class="next-title">{title}&nbsp;<span aria-hidden="true">→</span></span></a>'
# Preserve old mode bookmarks at the opening theorem.
legacy=''.join(f'<span class="legacy" aria-hidden="true" id="{bookmark}"></span>' for bookmark in ('lean-reading','definitions','simplicity'))
def layout(key,title,body,extra=''):
    links=''.join(f'<a href="{slug}.html" '+('aria-current="page"' if key==slug else '')+'>'+txt+'</a>' for slug,txt in sections)
    if key in ('map','history'):
        opening=dict(map='induction',history='galois')[key]
        end=body.index('</p>',body.index('{{'+opening+'|'))
        body=body[:end+4]+opener(opening)+body[end+4:]
    body=mark_proofs(body)
    body=re.sub(r'\[\[([\w ]+)\]\]',lambda m: cite(m.group(1)),body)
    footer='<footer class="wrap">'+brand+'<a class="secondary" href="#main">Back to the top ↑</a></footer>' if key=='references' else ''
    description={
        'index':'A historical telling of the classification of finite simple groups in both classical mathematics and Lean, wielding the old and the new.',
        'history':'Follow the people behind the classification, from Galois’s letter to the mathematicians and engineers who formalized the proof in Lean.',
        'map':'Why is the list complete? Follow a hypothetical missing group through two worked examples and the main reductions in the classification proof.',
        'references':'Find the original papers, manuscripts, contributor credits and pinned Lean sources for CFSG-story.'
    }[key]
    page=f'''<!doctype html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} · CFSG-story</title><meta name="description" content="{description}">
<meta property="og:title" content="{title} · CFSG-story"><meta property="og:description" content="{description}"><meta property="og:type" content="article">
<link rel="icon" href="assets/seal.svg"><link href="reader.css" rel="stylesheet"><link href="style.css" rel="stylesheet"><script defer src="site.js"></script><script defer src="lean-live.js"></script><script defer src="margin.js"></script>{extra}</head>
<body class="page-{key}">{legacy if key=="index" else ""}<a href="#main" class="skip">Skip to content</a>
<header><div class="wrap mast">{brand}<button id="navbtn" aria-expanded="false" aria-controls="nav">Menu <span>☰</span></button><nav id="nav" aria-label="Main">{links}</nav></div></header>
<main id="main" class="wrap">{body}</main>
{footer}
{aside}
<section id="source-note" class="margin-reference" hidden aria-labelledby="source-title">
<div class="margin-head"><span id="source-number"></span><h2 id="source-title"></h2><button type="button" data-close-margin aria-label="Close reference panel">×</button></div>
<div class="margin-body">
<button type="button" data-back-lean hidden>← Back to Lean</button>
<p id="source-author"></p><p id="source-info"></p>
<div class="reader-actions"><a id="source-original" target="_blank" rel="noopener" aria-label="Open source in a new tab">Open source ↗</a><a id="source-bibliography">Bibliography</a></div>
</div></section>
</body></html>'''
    # Use the correct script and stylesheet even if an older edition is cached.
    def versioned(m):
        asset=m[1]
        revision=hashlib.sha256((out/asset).read_bytes()).hexdigest()[:10]
        return '"'+asset+'?v='+revision+'"'
    page=re.sub(r'"([a-z-]+[.](?:js|css)|assets/(?:cyclic|alternating|lie|lie-numbered|sporadic)[.]svg)"',versioned,page)
    drafts[out/(key+'.html')] = page
def heading(k,t,sub):
    return f'<div class="heading"><div class="eyebrow">{k}</div><h1>{t}</h1><p class="lead">{sub}</p></div>'
hero='''<div id="statement" class="hero"><div class="intro"><div class="eyebrow">An illustrated history</div>
<h1>The Classification<br><em>of</em> Finite Simple Groups</h1>
<p class="lead"><em>Theorem.</em> {{statement|<span data-word="0">Every</span> <span data-word="1">finite</span> <span data-word="2">simple</span> <span data-word="0">group</span> <span data-word="4">is <span class="ink-link">isomorphic</span> to</span> <span data-word="5">a cyclic group of prime order</span>, <span data-word="6">an alternating group on at least five letters</span>, <span data-word="7">a simple group of Lie type</span>, or <span data-word="8">one of the 26&nbsp;sporadic&nbsp;groups</span>.}}[[cameron smith]]</p>
<div class="actions"><a class="primary" href="#groups">Explore the groups</a>'''+opener('statement')+'''</div></div>
<figure class="solid"><canvas title="Drag to rotate the icosahedron" id="solid" tabindex="0" aria-label="An engraved icosahedron. Drag or use the arrow keys to rotate. Home resets the view." width="1240" height="940"></canvas>
<figcaption><a href="#alternating">The icosahedron &amp; its 60 rotations</a> <button aria-label="Reset orientation" title="Reset orientation" id="reset-solid"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" width="18" height="18" aria-hidden="true"><path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/></svg></button></figcaption></figure></div>'''
home=hero+'<section id="groups">'+section('The four classes')+groupgrid()+'''</section>
<section class="counting" id="meaning">
<h2>What makes a group simple?</h2>
<p>Move the second hand of a clock forward by 60 ticks and it’s back where it started. That gives us 60 distinct shifts, from 0 to 59 ticks. The <a href="#statement">icosahedron</a> has 60 rotations, too. Only one of these two groups is simple. What sets them apart?[[judson a5 cay]]</p>
<p>On the clock, try using only even shifts. Two even shifts in a row still give an even shift, and you can undo an even shift with another one. These 30 moves form a <em>subgroup</em>. Shift the hand by any amount, make an even shift, then undo the first shift. You’re left with the same even shift. A subgroup is <em>normal</em> if every move in it stays in the subgroup when you perform any group move first and undo it afterward.[[cameron]]</p>
<p>Now pick a vertex of the icosahedron. The five rotations that hold it still form a subgroup too. But if you first turn the solid, rotate around the original axis and then undo that first turn, the result can be a rotation about a different axis. This subgroup fails the test. In fact, the <a href="#alternating-simplicity">argument for A₅</a> rules out every normal subgroup between the identity and the whole rotation group.[[a5 acount]]</p>
<p>{{simple|A group is ~<em>simple</em>~ if it has ^0^more than one element^ and its only ^1^normal subgroups^ are ^2^the identity subgroup and the whole group^.}} So the rotation group is simple. The clock group has a normal subgroup of 30 even shifts, so we can <a href="history.html#holder">break it down further</a>.[[cameron asch acount]]</p>
<p>The rotation group itself appears under three names on the list.[[smith periodic a5]]</p>
<div class="equation ident"><a href="#alternating">A₅</a> ≅ <a href="#lie">PSL₂(4)</a> ≅ <a href="#lie">PSL₂(5)</a></div>
<p>The symbol ≅ means <em>isomorphic</em>. {{muliso|We can relabel the elements of one group to get the other while ~preserving every product~.}} Lean writes <code>≃*</code> for such an isomorphism.[[cameron tau]]</p>
<p>The four headings describe constructions that can overlap. Cyclic groups of prime order and alternating groups on at least five letters each give one infinite family. Under the <a href="#lie">counting convention used here</a>, groups of Lie type give 16 more. And then there are 26 groups that fit none of those patterns.[[smith periodic]]</p>
</section>
''' + next_page('history','Who found the groups on the list?')
examples=[]
(out/'site.js').write_text("const sources="+json.dumps(sources,ensure_ascii=False)+";\n"+Path("ui.js").read_text())

(out/'reader.css').write_text(stylesheet())
(out/'lean-live.js').write_text(live_script())
items, excerpts = compile_reader(sources,core)
from proofs.build import plan, OUTPUT
index=json.loads(Path('definitions.json').read_text())
from proofs.names import with_destinations
with_destinations(index)
(out/'margin.js').write_text(bundle(items,excerpts,index,
    repositories={'mathlib4':'Mathlib','lean4':'Lean','CFSG':'Axiom','CFSG-applications':'Axiom'},
    checks=plan(), annotations=OUTPUT, source_index=out/'source-index.js'))
def graphkey(k):
    if k=='cyclic':
        return '<div class="graph-key"><b class="graph-name">C₆</b><label>Each arrow adds <select aria-label="Step size" id="step-size"><option>1</option><option selected>2</option><option>3</option></select></label></div>'
    if k=='alternating':
        return '<div class="graph-key"><span><i class="solid-line"></i> (1 2 3 4 5)</span><span><i class="broken-line"></i> (1 2)(3 4)</span><button class="enlarge" aria-pressed="false">Enlarge</button></div>'
    return ''
def family(i,headline,primer,visual,instruct,controls,cap,essay):
    k,t,f,num,alt=groups[i]
    following,caption=(groups[i+1][:2] if i+1<len(groups) else ('meaning','What makes a group simple?'))
    key=dict(cyclic='cyclic',alternating='alternating',lie='galois',sporadic='m11')[k]
    actions=f'<div class="controls">{controls}<button class="reset">Reset</button></div>'
    examples.append(f'''<section class="chapter {k}" id="{k}" data-lean-scope tabindex="-1" aria-labelledby="title-{k}">
    <div class="instrument"><div class="lesson">
    <a class="kicker" href="#groups">↑ The four classes</a>
    <h2 class="example-title" id="title-{k}">{t}</h2><p class="lead">{headline}</p><div class="primer"><p>{primer}</p>{opener(key)}</div>
    <div class="instructions"><h3>{visual}</h3><p>{instruct}</p>
    {actions if i!=1 else ''}<div class="deeper"><a href="#{k}-simplicity">Why is {["C₇","A₅","GL₃(𝔽₂)","M₁₁"][i]} simple?</a></div></div></div>
    <figure class="viewer" data-mode="{k}">{graphkey(k)}<div class="drawing">
    <svg class="graph" viewBox="-215 -205 430 410" aria-label="{alt}" role="group"></svg></div>
    <output class="position" aria-live="polite"></output>{actions if i==1 else ''}<figcaption>{cap}</figcaption>
    </figure></div>
    <article class="prose">{essay}{calculation(k)}
    <div class="switch-example"><a href="#{k}">↑ {t}</a><a href="#{following}">{caption} ↓</a></div></article></section>''')
family(0,'What difference can one extra point make?',
'Start at 0 and take steps of two around a circle. With six points, you’ll miss every odd number. Add just one point to the circle, keep the same stride, and something curious happens on the fourth step. It’s a clue to why {{cyclic|^1^a cyclic group^ of ~^0^prime order^~ is ^2^simple^}}.[[judson cameron]]',
'Follow the arrows',
'Add 2 three times on C₆. Switch to C₇ and try again. On which circle can you get back to 0 without visiting 1?',
'<button data-modulus="6" aria-pressed="true">C₆</button><button data-modulus="7" aria-pressed="false">C₇</button><button id="step">Take a step</button>',
'Each vertex is a shift. The filled circle marks your position. A double ring marks a previous stop. Change the step size above to try a different walk.',
'''<h2 id="cyclic-simplicity">Why is C₇ simple?</h2>
<p>On the six-point circle, the walk goes 0 → 2 → 4 → 0. These three shifts form a group of their own. Add two even shifts or undo either one and the result is still even. And because shifts commute, {{abeliannormal|this subgroup is ~normal~.}} That rules out C₆ as a simple group.[[judson cameron]]</p>
<p>On the seven-point circle you reach 6. The next step carries you past 0 to 1. Now you pick up every odd number you missed on the first trip around.</p>
<p>Could a different step leave you stranded? {{lagrange|~Lagrange’s theorem~ says the size of a subgroup divides the size of the group.}} {{residues|There are ~seven shifts~ in C₇.}} The only divisors of 7 are 1 and 7. So {{primeonly|the only subgroups are ~the identity subgroup and the whole group~.}} Even before we ask which ones are normal, the proof is over.[[cameron]]</p>
<p>The same argument works for any prime <i>p</i>. The shifts under addition modulo <i>p</i> form a simple group C<sub>p</sub>. {{generates|~Every nonzero step~ visits every point.}}[[cameron]]</p>
<h2>How to read a Cayley graph</h2>
<p>A <em>Cayley graph</em> gives each element a vertex. For every move you allow, an arrow goes from each element to the result of applying that move. On C₇, adding 2 generates the whole group. On C₆ the same rule gives two separate triangles. You can see the subgroup containing 0 and its other <em>coset</em>, the same three positions shifted by 1.[[cay cameron]]</p>
<h2>The whole abelian case</h2><p>Suppose we know just one more thing about a finite simple group. Every pair of moves commutes. That makes the group <em>abelian</em>, so {{abeliannormal|~every subgroup~ is normal.}} Pick any nonidentity element of a simple abelian group. It must generate the whole group, making the group cyclic. A cyclic group of composite order <i>ab</i>, with <i>a</i> and <i>b</i> greater than one, has a proper subgroup of order <i>b</i> formed by multiples of <i>a</i>. {{abelian|So every finite simple abelian group is ~cyclic of prime order~.}}[[cameron smith]]</p>
<p>The seven-point walk also solves a puzzle about pairing up the elements of a group. <a href="map.html#hall-paige">Hall and Paige asked a version of this question for every finite group.</a></p>''')
family(1,'What do five letters have to do with a solid that has 12 corners?',
'Write the numbers 1 to 5 in a row. You’re free to swap any two entries, as long as you make an even number of swaps in all. Exactly half the arrangements qualify. That leaves 60, the number of rotations of the icosahedron. {{alternating|The ^1^even permutations^ on <i>n</i> letters form A<sub>n</sub>. For ~^0^<i>n</i> ≥ 5^~ these groups are ^2^simple^.}}[[cameron a5]]',
'How to read a cycle',
'Follow the numbers in parentheses, then return to the first one. The cycle <b>(1 5 2)</b> sends 1 to 5, 5 to 2 and 2 back to 1. It leaves 3 and 4 fixed. The identity <i>e</i> fixes all five.[[cycles]]',
'<button id="turn" aria-label="Multiply on the right by (1 2 3 4 5)">(1 2 3 4 5)</button><button id="cross" aria-label="Multiply on the right by (1 2)(3 4)">(1 2)(3 4)</button><button id="undo">Undo</button>',
'Select a vertex to start there. Each button multiplies on the right by the cycle or pair of cycles shown. Try the two buttons in order three times. Where do you land?[[cay]]',
'''<h2 id="five-cubes">The five hidden cubes</h2>
<p>Where are the five objects the rotations could possibly permute? Look at the centers of the 20 triangular faces. Join the centers of neighboring faces. The new solid is a dodecahedron, and eight of its corners can serve as the corners of a cube. There are exactly five ways to pick out such a cube.[[cubes]]</p>
<figure class="five-cubes"><div><span><img src="assets/cube-1.svg" alt="" width="168" height="168" loading="lazy">1</span><span><img src="assets/cube-2.svg" alt="" width="168" height="168" loading="lazy">2</span><span><img src="assets/cube-3.svg" alt="" width="168" height="168" loading="lazy">3</span><span><img src="assets/cube-4.svg" alt="" width="168" height="168" loading="lazy">4</span><span><img src="assets/cube-5.svg" alt="" width="168" height="168" loading="lazy">5</span></div><figcaption>Five cubes in the same dodecahedron. Each corner belongs to two cubes. Dashed edges are at the back.[[cubes]]</figcaption></figure>
<p>Number the cubes 1 through 5. Now turn the icosahedron. The cubes change places. If the first cube moves to the second spot, the second to the third and so on around to the first, we can record the rotation as (1 2 3 4 5). Follow the solid arrow from <i>e</i> to find it on the graph.[[cubes]]</p>
<h2>From a solid to a graph</h2>
<p>Mark an arrow along one edge of the <a href="#statement">icosahedron</a>. A rotation can send its tail to any of 12 vertices, then its tip to any of five neighbours. Each of the 60 arrows determines one rotation. Track the cubes through those 60 rotations and you get 60 distinct permutations, all even. Since a pair of successive rotations permutes the cubes by composing the two permutations, this correspondence is an isomorphism. The <a href="references.html#cube-method">calculation behind the drawings</a> checks every case. {{altcount|The number of even permutations on five letters is ~5! ÷ 2 = 60~.}}[[a5 cay cubes]]</p>
<p>Cut a little off each vertex. Each cut makes a pentagon, and each triangular face becomes a hexagon. The 60 new vertices correspond to the 60 directed edges of the original solid. Once we choose a starting directed edge, each new vertex also names a rotation. Flatten this graph onto the page to get the diagram above.[[cay]]</p>
<p>Each solid arrow takes you from a permutation <i>g</i> to <i>g</i>(1 2 3 4 5). A dashed edge takes you to <i>g</i>(1 2)(3 4). It works in either direction because swapping the same pairs twice undoes both swaps. Read products from right to left.[[cycles]] For example, (1 5 2)(1 2 3 4 5) = (2 3 4). The five-cycle sends 1 to 2, and the three-cycle sends 2 straight back to 1.</p>
<p>Starting at <i>e</i>, take a solid arrow and then a dashed edge. The product (1 2 3 4 5)(1 2)(3 4) is (1 3 5). That explains why repeating the pair three times takes you home.</p>
<h2>What changes at five?</h2>
<p>Try the double swap (1 2)(3 4). On four letters there are just three ways to swap two pairs. Those three permutations, together with the identity, form a subgroup of A₄. Relabel the letters any way you like. A double swap stays a double swap. That makes the subgroup normal, so A₄ fails the simplicity test.[[cameron acount]]</p>
<p>On five letters there’s a spare. Now you can relabel a double swap so that it moves 5 and leaves 1 alone. Our old set of four has lost its special status. Could some other set work?</p>
<p>{{normal|A ~normal subgroup~ has to contain every conjugate <i>gxg</i>⁻¹ of each element <i>x</i> it contains.}} For permutations, that means relabeling by any <i>g</i> in our group. In A₅, a normal subgroup that takes one double swap must take all 15. Take a 3-cycle and it must take all 20. The 24 five-cycles split into two batches of 12, because we have only even relabelings at our disposal.[[acount a5]]</p>
<p>For a 3-cycle, the even permutations commuting with it are just its three powers. For a 5-cycle they are its five powers. A double swap fixes one letter and commutes with exactly the identity and the three double swaps on the remaining four letters. {{classsize|The class sizes are 60 divided by these ~centralizer orders~.}} Of the 24 possible 5-cycles, each class accounts for 12. This is orbit–stabilizer applied to conjugation.[[a5 smith]]</p>
<p>There’s a small exception worth knowing. A₃ is simple too. Its three elements form the cyclic group C₃, already on the list. The uninterrupted series of nonabelian simple alternating groups begins at five.[[cameron smith]]</p>
<p>{{altdef|A₅ consists of the permutations of five letters with ~sign +1~.}} It also occurs as PSL₂(4) and PSL₂(5). Different constructions can give the same group. Classification up to isomorphism counts a group only once, however many descriptions it has.[[a5]]</p>''')
family(2,'Can a straight line turn into a circle?',
'Mark the corners of a triangle, the midpoint of each side and the center. Each pair of points must lie on a line with one other point. In the <em>Fano plane</em>, the line through the three midpoints is drawn as a circle. The 168 symmetries of this geometry form a group isomorphic to PSL₂(7). {{galois|Apart from a single point, ~^2^seven is the smallest number^~ of points on which it can act transitively.}}[[gl fano galcode]]',
'Move a line',
'Select the midpoints (0, 1, 1) and (1, 0, 1). The circle lights up. Apply Shear. Which straight line has taken its place?',
'<button id="shift">Cycle coordinates</button><button id="shear">Shear</button>',
'Each point is a nonzero vector over 𝔽₂. Add the two selected vectors to get the ringed point.',
'''<h2>Why the line survives</h2><p>Add the coordinates modulo two, so that 1 + 1 gives 0. For instance, (0, 0, 1) + (0, 1, 0) = (0, 1, 1). Those three points lie on a line. In general a line consists of <i>u</i>, <i>v</i> and <i>u + v</i>. An invertible linear map <i>T</i> preserves this rule because {{linear|~<i>T(u + v) = T(u) + T(v)</i>~}}. The two controls send (x, y, z) to (y, z, x) and (x + y, y, z), respectively. Even when a straight line becomes the circle, incidence survives.</p>
<p>To specify a linear symmetry, pick the images of three basis vectors. There are seven choices for the first, six outside its span for the second, and four outside their plane for the third. This gives 7 × 6 × 4 = 168. Conversely, extend any permutation that takes lines to lines by fixing (0, 0, 0). It preserves addition for distinct nonzero vectors by the three-point rule. For equal vectors or a zero vector the rule holds automatically. So our count includes every symmetry.[[fano gl]]</p>
<p>This group, GL₃(𝔽₂), is also PSL₃(2) and PSL₂(7). The 2 in PSL₃(2) names the field in this drawing. The same group can be constructed with two-by-two matrices over a field of <em>seven</em> elements. Its action on seven points gives a <a href="history.html#letter">concrete instance of Galois’s last letter</a>. {{stabilizer|The ~subgroup fixing one point~ has seven cosets, one for each possible image of that point.}} {{index|This number is the ~<em>index</em>~ of the subgroup.}} {{galois|For <i>p</i> equal to ~^0^5, 7 or 11^~, the ^2^smallest index^ of a proper subgroup of PSL₂(<i>p</i>) is ^1^<i>p</i>^.}}[[gl galcode]] The same group surfaced in a <a href="history.html#obstruction">problem with a published proof</a> in 2026.</p>
<h2>Sixteen families</h2><p>For a prime power <i>q</i>, the field 𝔽<sub>q</sub> has <i>q</i> elements. A central example is PSL<sub>n</sub>(q), the determinant-one matrices over that field with scalar matrices identified with the identity. In the binary example the only nonzero scalar is 1, so neither step reduces the group.[[cameron gl]]</p>
<p>{{lie|For every ^0^admissible choice of parameters^, ^1^there is a group^ that is finite, nontrivial, simple and of the ~^2^specified Lie type^~.}} The notation <i>X<sub>r</sub>(q)</i> records a type, a rank and a field parameter. Here A<sub>r</sub> names a diagram type, distinct from the alternating group. The first row lists the {{tags|~six classical families~}}. Some parameters are restricted, and the smallest examples need exceptions.[[smith]]</p>
<dl class="catalog"><dt>Classical</dt><dd>A<sub>r</sub>, ²A<sub>r</sub>, B<sub>r</sub>, C<sub>r</sub>, D<sub>r</sub>, ²D<sub>r</sub></dd>
<dt>Exceptional, untwisted</dt><dd>G₂, F₄, E₆, E₇, E₈</dd>
<dt>Exceptional, twisted</dt><dd>²B₂, ³D₄, ²E₆, ²F₄, ²G₂</dd></dl>
<p>For example, PSL₂(2) and PSL₂(3) fail to be simple.[[fields]] The Suzuki and two Ree families use odd powers of 2 or 3. We include the Tits group ²F₄(2)′, the simple derived subgroup of ²F₄(2), with the groups of Lie type. Some authors list it separately because the simple group has index two in the group from the usual construction.[[smith periodic conventions tits]]</p>''')
family(3,'Which point must come fifth?',
'In the Fano plane, two points determine a third. In this picture, four points determine a fifth. Start with 1, 2, 3 and 4. Their partner is 5. Change 4 to 6 and the answer jumps to 10. Each set of four belongs to exactly one such set of five, called a <em>block</em>. The 66 blocks form the small Witt design, a Steiner system denoted S(4, 5, 11). Its symmetries form the smallest sporadic group. {{m11|The Mathieu group M₁₁ has ~^0^7,920 elements^~.}}[[cuypers m11 witt]]',
'Find the fifth point',
'Choose four points. A double ring marks the unique fifth point. Apply a generator of M₁₁ to move the entire block. To try another set, select a new point or reset.',
'<button id="genA">Apply a</button><button id="genB">Apply b</button>',
'These eleven points carry the action of M₁₁. Solid lines join the four chosen points. Dashed lines lead to the fifth. A point stands for a letter on which the group acts.',
'''<h2>Why exactly 66 blocks?</h2>
<p>For decades, mathematicians knew Mathieu’s group as a collection of permutations. Then Robert Carmichael in 1937 and Ernst Witt in 1938 independently constructed the design it preserves. That gives us a way to turn the question around. Start with the blocks. Which permutations leave the whole collection intact? The answer is M₁₁.[[wittdesign cuypers]]</p>
<p>There are 330 ways to pick four of eleven points. A block of five contains five such choices. Each choice belongs to exactly one block, so 330 ÷ 5 = 66. Moreover M₁₁ can send any ordered list of four distinct points to any other. There are 11 × 10 × 9 × 8 = 7,920 ordered lists, exactly the order of the group. Each move between two lists is therefore unique.[[m11 witt]]</p>
<h2>How the diagram computes the blocks</h2><p>Start with {1, 2, 3, 4, 5}. Apply the {{mgen|~two generators of M₁₁~}} to each new set until no new sets appear. In cycle notation they are</p>
<p class="equation"><i>a</i> = (2 10)(4 11)(5 7)(8 9)<br><i>b</i> = (1 4 3 8)(2 5 6 9).</p>
<p>The browser computes this orbit directly. The two generators preserve the collection, so they must send the fifth point of one choice to the fifth point of its image.[[m11 witt]] Lean numbers the points from zero. Subtract one from each label and the cycle (1 4 3 8) becomes (0 3 2 7).</p>
<h2>All 26 sporadic groups</h2><p>These simple groups lie outside the infinite families. {{sporadic|Each of the ~^0^26 names^~ selects ^1^a group^ that is finite and ^2^simple^.}} A shared name can record a discoverer or a common construction. The four Janko groups, for instance, arose in quite different settings.[[smith]]</p>
<dl class="catalog"><dt>Mathieu</dt><dd>M₁₁, M₁₂, M₂₂, M₂₃, M₂₄</dd><dt>Janko</dt><dd>J₁, J₂, J₃, J₄</dd><dt>Conway</dt><dd>Co₁, Co₂, Co₃</dd><dt>Fischer</dt><dd>Fi₂₂, Fi₂₃, Fi₂₄′</dd><dt>Monster series</dt><dd>HN, Th, B, 𝕄</dd><dt>Seven others</dt><dd>He, HS, Ly, McL, O’N, Ru, Suz</dd></dl>
<p>{{monster|The largest is ~the Monster~, a simple group with two conjugacy classes of involutions.}} It has about 8.08 × 10<sup>53</sup> elements. Twenty of the sporadic groups, including the Monster itself, occur as quotients of its subgroups. Even a group of that size can enter a concrete problem about <a href="map.html#hall-paige">pairing group elements</a>.[[monster smith ax]]</p>''')

home=home.replace('<section class="counting"', ''.join(examples)+'<section class="counting"')
layout('index','The Classification of Finite Simple Groups',home,'<script defer src="engraving.js"></script><script defer src="permutations.js"></script><script defer src="models.js"></script><script defer src="groups.js"></script>')

images={
'galois':('Évariste Galois','After a drawing from memory by Alfred Galois, the sitter’s brother. Le Magasin pittoresque, 1848.','Galois-1848.jpg'),
'jordan-torino':('Camille Jordan','Eugène Pirou, catalogued 1889–1922. Archivio storico dell’Accademia delle Scienze di Torino, IST. 4.1.3. 2.','Camille_Jordan,_dal_1889_al_1922_-_Accademia_delle_Scienze_di_Torino_0141_B.jpg'),
'lie':('Sophus Lie','L. Szaciński, 1881. Kunstbibliothek Berlin, 1992,32/003a.046. Reproduced in Reinhard Bölling, Das Fotoalbum für Weierstraß (Vieweg, 1994).','Das_Fotoalbum_f%C3%BCr_Weierstra%C3%9F_043_(Sophus_Lie).jpg'),
'holder':('Otto Hölder','H. Brandseph studio, Stuttgart, 1883–85. Kunstbibliothek Berlin, 1992,32/003a.105. Reproduced in Bölling, Das Fotoalbum für Weierstraß (1994).','Das_Fotoalbum_f%C3%BCr_Weierstra%C3%9F_034_(Otto_H%C3%B6lder).jpg')}
stories=[
('galois','1832','A letter to Auguste Chevalier','galois',
'''The night before he fought a duel, Évariste Galois asked a favor of his friend Auguste Chevalier. Would he get Jacobi or Gauss to judge the importance of his discoveries? Galois died at 20. The likeness here, drawn from memory by his brother Alfred, appeared in a magazine 16 years later.[[letter dupuy Galois]]
Alfred and Chevalier copied the manuscripts. Joseph Liouville published the collected mathematics in 1846. One passage of the letter leads back to our <a href="index.html#lie">seven-point plane</a>.[[letter Galois]]
In modern terms, the group in one of his examples is PSL₂(7). Its usual playground is a projective line with eight points, the seven residues modulo 7 and a point at infinity. The plane lets it act on just seven, with every point able to reach every other. Mathematicians call such an action <em>transitive</em>. For which primes <i>p</i> ≥ 5 can PSL₂(<i>p</i>) act transitively on at least two but {{smallaction|~fewer than <i>p</i> + 1 points~?}}[[gl galcode]]
It happens exactly {{galois|when <i>p</i> is ~^0^5, 7 or 11^~. In each case PSL₂(<i>p</i>) has a proper subgroup of ^1^index <i>p</i>^.}} On the plane, take the subgroup that fixes a chosen point. Its seven cosets correspond to the seven places that point can go.[[gl galcode]]'''),
('mathieu','1859–1873','What happens if we add a point?','',
'''Galois’s example saves a point. Émile Mathieu tried going the other way. Could he add a point and gain new permutations, yet recover the original group by holding the new point still? He announced remarkable examples on 12 and 24 letters. His account of the constructions appeared in 1873.[[Mathieu_Emile mathieu73]]
The subgroup fixing a point in M₁₂ gives <a href="index.html#sporadic">M₁₁</a>. {{m11|M₁₁ has ~7,920 elements~.}} Together with M₂₂, M₂₃ and M₂₄ the first two groups form {{mathieus|~the five Mathieu groups~}}. Nearly a century passed before the next sporadic group appeared.[[smith]]'''),
('jordan','1870','An engineer’s book','jordan-torino',
'''Camille Jordan worked as an engineer in Privas, Chalon-sur-Saône and Paris. He did much of his original mathematics during those years. In 1870 he gathered a decade of work on permutation groups into his <i>Traité des substitutions et des équations algébriques</i>.[[Jordan]]
Jordan studied how to take a group apart. Choose a normal subgroup, then a normal subgroup of that subgroup, and continue until only the identity remains. If two people make different choices, will they find the same pieces?[[Jordan Holder]]'''),
('lie','1870–1893','A geometer under arrest','lie',
'''In Paris, Jordan helped Sophus Lie see the use of groups in geometry. When war broke out between France and Prussia, Lie set out on foot for Italy. At Fontainebleau the authorities took his mathematical notes for coded messages and arrested him. Gaston Darboux helped secure his release.[[Lie]]
Lie and Friedrich Engel later wrote three volumes on continuous transformation groups. The finite groups named after Lie came by a longer route. In the 1950s Claude Chevalley used bases with integral structure constants to construct groups over finite fields. Robert Steinberg found a way to twist the construction by combining two symmetries, one of a diagram and one of the field. Michio Suzuki and Rimhak Ree found further families.[[Lie smith]]'''),
('holder','1889','The factors themselves','holder',
'''Otto Hölder entered the Stuttgart polytechnic to study engineering, then changed course. Felix Klein’s lectures at Göttingen led him from Galois theory to composition series.[[Holder]]
Hölder answered the question left by Jordan’s chains. Refine a chain until no more normal subgroups can be inserted. The successive quotients are simple. They are the pieces to compare. {{jordan|The ~composition factors~ agree up to order and isomorphism, including their multiplicities.}} Which pieces are possible? That became the <a href="index.html#statement">classification problem</a>.[[Holder cameron]]'''),
('brauer','1933–1955','How much can one element tell us?','',
'''Nazi legislation drove Richard Brauer from his teaching post in Königsberg in 1933 because he was Jewish. A one-year position in Lexington, Kentucky gave him a place to continue. His wife and two young sons joined him three months after he arrived.[[brauer]]
Two decades later, Brauer and his doctoral student K. A. Fowler found a way to narrow the search. Pick a move that undoes itself, like a half-turn. Collect all the moves that commute with it. If you know this group, the <a href="map.html#centralizer">centralizer</a>, only finitely many finite simple groups can have that centralizer. Could they always find such a move? They needed to know that {{involution|every nonabelian finite simple group contains ~an involution~.}}[[brauer smith odd]]'''),
('suzuki','1950s–1960','A conjecture in the margin','',
'''Walter Feit remembered a copy of William Burnside’s book in the University of Chicago library. Beside a conjecture that every nonabelian finite simple group has order divisible by two, Leonard Dickson had written “also by 3.” Michio Suzuki found an entire family of simple groups whose orders escape divisibility by three. Suzuki had settled the question in the margin. The question in print was still open.[[feit]]'''),
('feit-thompson','1960–1963','Twenty-five pages, they thought','',
'''Feit and John Thompson thought the printed conjecture might take about 25 pages. Charles Curtis remembered the pair filling one blackboard after another in Chicago. Their paper eventually occupied pages 775 to 1029 of a single issue of the <i>Pacific Journal of Mathematics</i>.[[feit odd]]
The authors thanked A. A. Albert for organizing the year in Chicago and Everett Dade for finding errors. Their result went further than Burnside’s conjecture. They proved that {{odd|every ^0^finite^ group of ~^1^odd order^~ is ^2^solvable^.}} Consequently {{involution|every nonabelian finite simple group has an ~element of order two~.}} <a href="map.html#even">One could now look for the same kind of element in every possible counterexample.</a>[[odd smith]]'''),
('gorenstein','1972','A plan for an entire field','',
'''Every nonabelian simple group in the search now had an involution. How far could the centralizers take the search? At a 1972 meeting in Chicago, Daniel Gorenstein laid out a program that he thought could finish the classification. Michael Aschbacher recalled that some senior colleagues regarded it as “science fiction.” Gorenstein matched people to problems and offered ideas for getting started. He also guarded his mornings at Rutgers for mathematics, leaving much of the university business to the afternoon.[[gor asch]]'''),
('monster','1973–1982','A subgroup before its parent','',
'''Bernd Fischer and Robert Griess independently found evidence for the Monster in 1973. While its existence remained uncertain, Simon Norton devoted his thesis to groups that would sit inside it. With computational help from Peter Smith, he built a group that Koichiro Harada had also investigated. We now call it the Harada–Norton group.[[norton]]
Griess’s 1982 paper constructed the Monster using a 196,884-dimensional algebra. He credited Norton’s work as an inspiration. The <a href="index.html#sporadic">list of sporadic groups</a> records both the subgroup and the extraordinary object that contains it.[[smith norton]]'''),
('quasithin','1980s–2004','Another generation of readers','',
'''By the early 1980s, mathematicians widely regarded the classification as settled. But a reader who wanted to check one case, called quasithin, would have run into an unfinished manuscript by Geoffrey Mason. Michael Aschbacher and Stephen Smith took up the problem. Seven years of work went into the two volumes they published in 2004. In the Lean proof, {{qt|the ~quasithin case~ includes a bound of two on a quantity called even rank.}}[[asch qt axiom26]]
Four decades after his work with Feit, Thompson read large portions of both volumes and suggested simplifications. A Florida seminar, including Chat Ho and Peter Sin, also caught errors. The authors record this work in their preface.[[qt]]'''),
('revision','1982 onwards','Rewriting the proof','',
'''In spring 1982 Gorenstein and Richard Lyons asked Ronald Solomon to join a project that would bring a proof scattered across hundreds of articles into a coherent sequence of books. Gorenstein died in 1992. The collaboration continued, with Inna Capdeboscq joining Lyons and Solomon on the analysis of groups that posed difficulties at both 2 and 3.[[sol gor]]'''),
('axiom','October 2026','When a proof has to be read by a machine','',
'''More than 40 years after Lyons and Solomon set out to rewrite the proof, they were advising another group of readers. This time, one of the readers was a computer.[[team axiom26]]
At Axiom, Dean Cureton, Vasily Ilin, Bhavik Mehta and Niels Voss were the four core contributors to a <a href="references.html#contributors">team of 31 authors</a>. Cureton and Mehta worked on both the mathematics and the engineering. Ilin and Voss worked on the engineering. The team followed the original papers for much of the proof, translating the arguments into Lean.[[axiom26 team core]]
{{statement|Their goal was to prove that every finite simple group matches a ~list entry~.}} The Tau Ceti contributors had already written down what a match would mean. To read their definition, follow the word <a href="index.html#statement">isomorphic</a> in the opening theorem. Lean’s kernel checks that a proof establishes precisely the statement it was given.[[tau result core]]
The challenge was what to write between one line of a paper and the next. In one argument, a step that was supposed to keep a group inside a carefully chosen family could send it right out again. The escapee was PSL₂(7), the group in Galois’s letter.[[ugt axiom26]]''')]
def story(data):
    key,date,t,img,copy=data
    portrait=f'<figure class="portrait"><a href="references.html#img-{img}"><img src="assets/{img}.jpg" alt="{images[img][0]}" loading="lazy"></a><figcaption>{images[img][0]}</figcaption></figure>' if img else ''
    paragraphs=''.join('<p>'+s+'</p>' for s in copy.splitlines())


    return f'<article class="event" id="{key}"><aside><a class="kicker" href="#{key}">{date}</a>{portrait}</aside><div><h2>{t}</h2>{paragraphs}</div></article>'
history=heading('People &amp; manuscripts','The people behind the proof','A letter written in 1832 and a computer proof completed in 2026 have a curious detail in common. In each, a group that ordinarily moves eight points manages to get by with seven.[[letter galcode ugt]]')
history+='<div class="jump"><a href="#galois">The early years</a><a href="#suzuki">The odd-order problem</a><a href="#gorenstein">The classification project</a><a href="#revision">The revision</a><a href="#axiom">Lean, 2026</a></div>'
history+='<div class="timeline">'+story(stories[0])+diptych(sources)+''.join(map(story,stories[1:]))+'</div>'
history+='''<article class="prose" id="obstruction"><h2>What the seven points revealed</h2>
<p>John Walter’s 1986 argument for the Unbalanced Group Theorem relied on a family of groups called <i>ℒ₀</i>. Start with a member, carry out two operations, and you should have another member. Here’s what happens if you start with PSL₂(49).[[ugt axiom26]]</p>
<figure class="fieldpath"><a href="index.html#lie"><img src="assets/lie-numbered.svg" width="180" height="149" alt="Seven points of the Fano plane with six straight lines and a circular seventh line"></a><div><div>PSL₂(49)</div><small>fixed points of a field involution</small><div>PGL₂(7)</div><small>simple component</small><div>PSL₂(7)</div></div></figure>
<p>Start with PSL₂(49), a member of <i>ℒ₀</i>. Apply the field automorphism that raises entries to the seventh power. The elements it leaves fixed form a group isomorphic to PGL₂(7). Inside it sits a simple normal subgroup of index two, PSL₂(7). There is the problem. Walter’s family excludes this group because 7 is a Mersenne prime, 2³ − 1. A step in the argument had failed. Did the theorem survive?[[ugt]]</p>
<p>For the simple groups needed in the classification, the answer was yes. Lyons helped trace the earlier proofs. The Axiom team, with advice from Lyons, Daniel Nakano and Solomon, returned to a 1976 paper by Solomon and adapted his method of comparing subgroups called maximal 2-components. A shorter argument using a theorem of Richard Foote also works. In Remark 9.5 the authors explain why they present the longer route. It gives a stronger intermediate result and lets a reader follow the steps they formalized.[[ugt axiom26]]</p>
<p>The repaired argument helps <a href="map.html#recognition">identify an unknown group</a>. Under the hypotheses of this step, {{unbalanced|the group is of ~Lie type in odd characteristic~ or it is an alternating group of degree at least 7 that leaves remainder 3 on division by 4.}}[[ugtcode]]</p></article>'''
history+=next_page('map','How do we know the list is complete?')
layout('history','People behind the proof',history)

from routes import library
from lesson import chapter
proof=chapter(heading)
proof+=next_page('references','Read the sources')
layout('map','How the proof works',proof)

refs=heading('Bibliography &amp; credits','Sources and editions','Numbered notes throughout the atlas link to the works below. Historical recollections are attributed to the people who recorded them.')
refs+='''<div class="jump"><a href="#mathematics">Mathematics</a><a href="#history">Historical sources</a><a href="#formal">Lean &amp; applications</a><a href="#contributors">Contributors</a><a href="#library">Source files</a><a href="#lean-reader">How the reader works</a><a href="#studies">Teaching research</a><a href="#illustrations">Illustrations</a></div><div class="refs">'''
for k,r in sources.items():
    if k in ['cameron','letter','ax','fano','ink','barnett','axiom26','worked','liveweb','acount']:
        anchor,t={'acount':('examples-sources','Further reading on the examples'),'worked':('teaching-sources','Reading and mathematical learning'),'liveweb':('live-editor','The live editor'),'cameron':('mathematics','The theorem and its examples'),'letter':('history','Letters, memoirs and history'),'ax':('formal','Lean and its applications'),'fano':('additional','Further mathematical sources'),'ink':('editions','Manuscript and formal readings'),'barnett':('studies','Research on learning'),'axiom26':('axiom-project','Axiom and the 2026 proof')}[k]
        refs+=f'<h2 id="{anchor}">{t}</h2>'
    refs+=f'''<article class="ref" id="{k}"><a class="refnumber" href="#{k}">[{r['n']}]</a><div><b>{r['author']}</b>. <a href="{r['url']}" target="_blank" rel="noopener">{r['title']}</a>. {escape(r['info'],quote=False)}</div></article>'''
refs+=credits()+library(core)
checked_count=len(plan().contexts)
refs+='''<h2 id="versions">Which version am I reading?</h2>
<p>In November 2026, Axiom described thirty applications. Its report presented the Hall–Paige proof as conditional on inputs that were still being connected. The December revision supplies both conditional and unconditional versions. The applications cited here use the latter files at revision <code>15cab20</code> with the classification library at <code>b74053f</code>.[[ax apps core]]</p>
<p>This atlas compares each excerpt with the published file. It has not independently rebuilt the corpus or run the proof comparator. Axiom describes its review as self-assessed. The <a href="https://github.com/AxiomMath/CFSG-applications/tree/15cab20add0a9f7ebe69fa8907e8b8f20267049f">applications repository</a> gives checking instructions.[[team]]</p>
<h2 id="reading">Reading the two texts together</h2>
<p>The atlas pairs mathematical sentences with excerpts of Lean. In the opening theorem and the manuscript comparison, selecting a phrase marks its counterpart and explains it. The panel links to the full declarations at fixed revisions. The historical arguments sometimes take a different route. An automated check compares each excerpt against the linked source, in order, ignoring line breaks and spacing. The explanations are editorial readings. The check establishes only the accuracy of the transcription.</p>
<p>This design takes its cue from Barnett and colleagues’ guided work with primary mathematical texts and Ainsworth’s account of the effort involved in coordinating different representations.[[barnett ains]] Two research syntheses informed the placement of related passages together and the use of a shared highlight. They report average learning benefits across other materials. This edition has not been evaluated in a classroom.[[ginns signaling]]</p>
<h2 id="guide-method">Why the seven points return</h2>
<p>The seven-point plane gives readers a way to recognize PSL₂(7) when it turns up again in a gap in Walter’s argument. Mar and colleagues found that people generally understood and recalled narratives better than expository texts. The studies varied widely, and the authors found evidence of publication bias, especially in the memory results.[[narrative]]</p>
<p>Why tell the story of the missing proof? In a classroom experiment, students who read about scientists working through difficulties earned higher subsequent science grades than those who read only about achievements. Here the account of the quasithin case follows a specific obstacle and the people who resolved it. The study involved school students. It cannot tell us how readers of this atlas will respond.[[struggle qt]]</p>
<h2>Why the proof begins with two clocks</h2>
<p>A review by DeStefano and LeFevre found that choices among links can interrupt understanding, particularly for readers new to a subject. A simple hierarchy sometimes helped. The introductory argument here has one reading order, with the source notes available in the margin.[[hyper]]</p>
<p>Barbieri and colleagues found a mean benefit from worked examples across 55 mathematics studies (Hedges’ <i>g</i> = 0.48). Their data did not support a precise estimate by prior knowledge. Here the six- and seven-place clocks precede the argument for arbitrary order. Neither study tested this particular lesson.[[worked]]</p>
<p>Underlined phrases and the “View in Lean” button open the source beside a claim. A study of reading found that readers skipped a single colored word less often in a sentence. A separate study of interface tasks found that weak visual cues made controls harder to find. The atlas uses color sparingly and pairs it with a label or underline. These studies did not test this design.[[links signs color]]</p>
<p>The margin presents one passage at a time. Readers can follow a name to its definition and return to the previous passage. In a review of 56 investigations, Rey and colleagues found that breaking instruction into meaningful segments improved retention and transfer on average, at the cost of additional time. The research concerns multimedia lessons. Whether the same trade-off holds for readers of Lean remains an open question here.[[segments signaling]]</p>
<h2 id="lean-reader">How a phrase opens a proof</h2>
<p>In the <a href="index.html?lean=cyclic#cyclic">cyclic example</a>, select <em>prime order</em>. The highlight falls on <code>p.Prime</code>, an assumption. Select <em>simple</em> and it moves to <code>IsSimpleGroup</code>, part of the conclusion. An author chose those two correspondences. The proof also establishes that the group is finite.[[core]]</p>
'''
refs+=f'''<p><b>What the check mark means.</b> Lean 4.36.0 accepted <strong>{checked_count} of {len(excerpts)}</strong> displayed excerpts with their recorded setup and the pinned revision of Mathlib. The other {len(excerpts)-checked_count} carry the label <b>Source excerpt</b>. These checks cover the selected code. The English explanations and their correspondence with the proof require human judgment.[[manifest core]]</p>
'''
refs+='''<p><b>What happens on hover.</b> During the build, <a href="https://github.com/leanprover/subverso/tree/d2bedd2af4a6fed903c47d21c7fc86a86f930d3f">SubVerso</a> records the names and types Lean resolved in the checked passages. A separate index supplies definitions and links, including reviewed entries for passages that need the original project. Hover over a name or focus it with the keyboard to preview it. Click to read the definition in the margin. When only a preview is available, clicking keeps it open below the code. Ctrl-click or ⌘-click to open the declaration on GitHub.</p>
<p><b>Try changing the proof.</b> Replacing the prime assumption with <i>p</i> ≠ 0 shows a saved Lean error. To experiment yourself, choose <b>Edit in Live Lean</b>. The <a href="https://live.lean-lang.org/">online editor</a> receives a copy of the displayed code and its setup. Its Mathlib version can differ from the one used here. Choose <b>Source</b> to return to the article.[[liveweb]]</p>
<p>The excerpts use the Tau Ceti contributors’ statement (© 2026), Aaron Anderson’s definition of simplicity (© 2021), other <a href="assets/Mathlib-credits.txt">Mathlib contributions</a>, <a href="assets/Declaration-credits.txt">Lean and library declarations</a>, AxiomMath’s proof and its applications. The TauCeti and Mathlib revisions match the dependency manifest for this proof.[[tau simpledef core apps manifest]] <a href="assets/Lean-license.txt">Apache License 2.0</a>.</p>
<h2 id="illustrations">Illustrations and method</h2>
<p>The comparison of two clocks extends Thomas Judson’s example of the subgroup generated by 2 modulo 6. The five-letter argument follows Michael Harris’s GU4041 lecture at Columbia. Daniel Bump develops the seven-point plane, and Hans Cuypers develops the Mathieu groups through designs.[[judson acount fano cuypers]] The proof chapter’s two clock paths are repeated addition of two modulo six and seven. The thumbnails are keys to the four examples. The detailed A₅ diagram uses cycle notation. Select a vertex to see its permutation. The five triangles are an original calculation. Enumerate the even permutations of five letters, keep the 15 nonidentity elements whose square is the identity, and compare both products of every pair. For each letter, the three half-turns that fix it commute with each other and with none of the other twelve half-turns.[[a5 graphdef]]</p>
<p>The cover is an original computer drawing in the style of a copper engraving. Its twelve vertices are the cyclic permutations of (0, ±1, ±φ), where φ is the golden ratio. The compass arcs and letters are decorative. Dragging changes the viewpoint continuously. There are 60 ways to rotate the solid into coincidence with itself, including leaving it still. Reflections are excluded.[[a5]]</p>
<p id="cube-method">To check the five cubes, take the 20 face centers and rescale them to distance √3 from the origin. They form ten opposite pairs. Pick four pairs. They form a cube if vectors from different pairs have dot product ±1. This test finds five cubes, each with 12 edges of length 2. To check the rotations, map a fixed oriented triangular face to each face in its three possible cyclic orders. Each such choice specifies one rotation. Applying it to the centers permutes the five sets of eight corners. The calculation in <code>cubes.py</code> finds all 60 even permutations exactly once. This check uses numerical coordinates with a tolerance for rounding.[[cubes]]</p>
<p>The graphs are drawn from the mathematical data described in each example. The cyclic and alternating diagrams are Cayley graphs. The other two plates display smaller sets on which groups act. The Fano plane uses nonzero binary vectors. The small illustration for the sporadic groups joins all pairs of the eleven points. In the worked example, the blocks of five come from the orbit of the ATLAS block. The Tutte drawing uses the LCF sequence listed by MathWorld.[[cay gl witt m11 tutte]]</p>
<p>All four portrait files come from Wikimedia Commons, whose records mark them as public domain. The exhibition crops them for display. Each name links to the file history and rights record.</p>'''
for img,(name,info,path) in images.items():
    refs+=f'<article id="img-{img}" class="credit"><img src="assets/{img}.jpg" alt="" loading="lazy"><div><a href="https://commons.wikimedia.org/wiki/File:{path}">{name}</a>. {info}</div></article>'
refs+='''<p>The EB Garamond Project Authors and Adobe provide the two typefaces under the SIL Open Font License, <a href="assets/EB-Garamond-license.txt">EB Garamond</a> and <a href="assets/Source-Sans-license.txt">Source Sans 3</a>.</p>
<h2 id="license">Software license</h2>
<p>The original code for <a href="https://github.com/homeowmorphism/CFSG-story">CFSG-story</a> and the <a href="https://github.com/homeowmorphism/lean-reader-toolkit">Lean Reader Toolkit</a> is available under the <a href="assets/Lean-license.txt">Apache License, Version 2.0</a>. This covers the software that draws the figures and displays the proofs. The prose, annotations and illustrations are outside the software license. Quoted Lean code, images, manuscripts and fonts retain their own terms.</p>
<h2 id="edition">About this edition</h2>
<p><i>CFSG-story</i> is an independent educational website prepared with OpenAI Codex. Edition of 24 December 2026. It is a selective historical account and a guide to the proof. Its purpose is to let readers trace individual claims to primary documents, mathematical expositions and formal statements.</p>
<p>To cite a passage, use the page title, <i>CFSG-story</i>, the edition date and the page or section URL. For a theorem or historical observation, cite the linked work and the indicated page or theorem number directly.</p></div>'''
layout('references','Bibliography and credits',refs,'<script defer src="map.js"></script>')
documents, companion = story_links.compile_pages(drafts, items, excerpts, sources, imported_links)
for path, document in documents.items():
    path.write_bytes(document)
(out / 'literature-links.jsonl').write_bytes(companion)
