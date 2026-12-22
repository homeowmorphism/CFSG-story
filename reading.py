"""Small parallel readings. Place source spans next to precise prose, with paired selectors."""
def prepare(ref,core,apps,sha):
    pinned=core.replace('/tree/','/blob/')
    ref('fano','Daniel Bump','Simple Groups of Order 168','Stanford University, §1.10. The Fano plane and the stabilizers of its points and lines, in particular Exercise 1.10.3.','https://sporadic.stanford.edu/bump/group/gr1_10.html')
    ref('fields','Peter J. Cameron','Notes on Classical Groups','Queen Mary and Westfield College, chapter 2, Iwasawa’s lemma and the small fields.','https://maths.qmul.ac.uk/~pjc/class_gps/cg.pdf#page=22')
    ref('mathieu73','Émile Mathieu','Sur la fonction cinq fois transitive de 24 quantités','Journal de mathématiques pures et appliquées, series 2, 18 (1873), 25–46. The opening paragraph recalls his earlier announcement.','https://www.numdam.org/item/JMPA_1873_2_18__25_0.pdf#page=2')
    ref('brauer','J. J. O’Connor and E. F. Robertson','Richard Brauer','MacTutor History of Mathematics Archive, University of St Andrews. See the account of Königsberg, Lexington, and the collaboration with K. A. Fowler.','https://mathshistory.st-andrews.ac.uk/Biographies/Brauer/')
    ref('ink','Évariste Galois','Letter to Auguste Chevalier, last page','29 May 1832. Manuscript facsimile via Wikimedia Commons. Public domain. The English rendering of the closing sentence is this edition’s translation. The group-theoretic passage occurs earlier in the letter.','https://commons.wikimedia.org/wiki/File:E._Galois_Letter.jpg')
    ref('prime3','AxiomMath','GaloisMinimalDegree.lean','CFSG-applications, revision 15cab20, lines 28–32. The minimum index for 5, 7 and 11.',apps+'blob/'+sha+'/unconditional/CFSGOutsideClean/GaloisMinimalDegree.lean#L28-L32')
    for k,file,ln,info in [('four','CFSG_classification','4633-L4648','The four clauses of the catalogue theorem and their hypotheses.'),('oddlean','OO_odd_order_solvable','11-L13','The odd-order milestone, with its reference to the underlying proof.'),('qtlean','CLS_QTKE_classification','1866-L1879','Two versions of the quasithin recognition step. Here we explain the second one.')]:
        ref(k,'AxiomMath',file+'.lean','CFSG/Milestones, revision b74053f. '+info,pinned+'/CFSG/Milestones/'+file+'.lean#L'+ln)
    ref('team','AxiomMath','Formalization record and acknowledgments','CFSG, revision b74053f. See authors, related formalizations, review status, maintainers and mathematical advisers.',pinned+'/formalization.yaml')
    ref('barnett','Janet Heine Barnett, Guram Bezhanishvili, Jerry Lodder, David Pengelley, Hing Leung and Desh Ranjan','Learning Discrete Mathematics and Computer Science via Primary Historical Sources','HPM 2008, “Student projects for the classroom.” A teaching design with guided readings, especially the Euler graph theory example.','https://www.cs.nmsu.edu/historical-projects/Papers/HPM2008-historical-projects.pdf')
    ref('ains','Shaaron Ainsworth','DeFT: A conceptual framework for considering learning with multiple representations','Learning and Instruction 16 (2006), 183–198. DOI 10.1016/j.learninstruc.2006.03.001. Conceptual framework, abstract and introductory discussion.','https://doi.org/10.1016/j.learninstruc.2006.03.001')
    ref('ginns','Paul Ginns','Integrating information: A meta-analysis of the spatial contiguity and temporal contiguity effects','Learning and Instruction 16 (2006), 511–525. DOI 10.1016/j.learninstruc.2006.10.001. Abstract and introductory discussion of 50 studies.','https://doi.org/10.1016/j.learninstruc.2006.10.001')
    ref('signaling','Sascha Schneider, Maik Beege, Steve Nebel and Günter Daniel Rey','A meta-analysis of how signaling affects learning with media','Educational Research Review 23 (2018), 1–24. DOI 10.1016/j.edurev.2017.11.001. Abstract and results preview on cueing, retention and transfer.','https://doi.org/10.1016/j.edurev.2017.11.001')
data={
'statement':('tau','The theorem in Lean','{Every group} that is {finite} and {simple} {has a list entry} {whose group is isomorphic to it}.','{∀ (G : Type u) [Group G]} [{Finite G}]\n  [{IsSimpleGroup G}],\n  {∃ i : CFSGIndex}, {Nonempty (G ≃* i.Group)}',[
'Take any type G equipped with a group operation. The letter u records its universe level. The remaining brackets give the hypotheses.',
'The group has only finitely many elements. Lean records that assumption in brackets.',
'The only normal subgroups are the trivial subgroup and the full group. Simplicity also excludes the one-element group.',
'There must be at least one choice of index i. The same abstract group can have several descriptions.',
'G ≃* i.Group means a bijection that preserves products. Nonempty says one exists.']),
'cyclic':('four','Prime order in Lean','For {a prime p}, we get a {simple group} by taking {addition modulo p}.','{p.Prime} → …\n{IsSimpleGroup} ({Multiplicative (ZMod p)})',[
'This is the hypothesis behind the walk. With six positions, a step of two would visit only three of them.',
'The conclusion concerns every prime p. The other two conjuncts assert finiteness and nontriviality.',
'ZMod p gives the residues. Multiplicative lets Lean treat addition as its group operation when applying the classification.']),
'alternating':('four','Alternating groups in Lean','{For five or more letters}, we get a {simple group} of {even permutations}.','{5 ≤ n} → …\n{IsSimpleGroup} ({alternatingGroup (Fin n)})',[
'At four letters the identity and the three double swaps form a proper normal subgroup. The lower bound is essential.',
'Simplicity here means that the group is nontrivial and has just two normal subgroups.',
'Fin n supplies n labels. Lean starts counting at zero. Shifting the labels by one gives the convention on our plate.']),
'lie':('four','The field and the type in Lean','For {admissible parameters}, {there exists a group} that is finite, nontrivial, simple and has the {specified Lie model}.','{Assembly.LowTwoRank.StatedLieAdmissible t n p f} →\n{∃ (H : Type) (_ : Group H)}, …\n{Blueprint.LieModel H t n p f}',[
'The inputs describe the type, type-specific parameter, prime and field exponent. Admissibility encodes restrictions on these choices.',
'The proof must supply a type H and a group structure on it. The following three conditions, omitted here, concern that same group.',
'The last condition links the group H to the requested model. Our picture uses the three-dimensional linear group over the field of two elements.']),
'sporadic':('four','The sporadic groups in Lean','{For each sporadic name}, simplicity holds for {the group it selects}.','{∀ s : TauCeti.SporadicName}, …\nIsSimpleGroup ({nativeCarrier s})',[
'Each of the 26 exceptions has a name in the formal list. The plate uses one of them, M₁₁.',
'The name selects a concrete mathematical object. The eleven points in the picture are what the group acts on. The group itself has 7,920 elements.']),
'galois':('prime3','Three primes in Lean','For p equal to {5, 7 or 11}, some subgroup H of PSL₂(p) {is proper} and has {index p}.','{p = 5 ∨ p = 7 ∨ p = 11} …\n{H ≠ ⊤} ∧ {H.index = p}',[
'The symbol ∨ means “or”. These three cases are the primes at least five where a smaller action is possible.',
'The symbol ⊤ means the whole group. Excluding it rules out the action on a single point.',
'The index counts cosets. The formal theorem also says that no smaller index is possible for a proper subgroup.']),
'odd':('oddlean','The odd-order theorem in Lean','A group that is {finite} and of {odd order} is {solvable}.','[Group G] [{Finite G}]\n(_h : {Odd (Nat.card G)}) : {Group.IsSolvable G}',[
'The capital G stands for an arbitrary group. The hypothesis Finite G allows every finite size.',
'Nat.card G counts the elements. Odd puts the entire numerical hypothesis of Feit and Thompson into one predicate.',
'The expression after the last colon is the conclusion. The next line in the source invokes the underlying proof. This short declaration records what the 255-page paper proved.']),
'qt':('qtlean','The quasithin case in Lean','Under the other quasithin hypotheses, {evenRank at most two} gives {catalogue membership}.','… (he : {evenRank G ≤ 2}) :\n  {Blueprint.Catalog G}',[
'In this case one examines normalizers of nontrivial 2-subgroups. At any odd prime, the elementary abelian subgroups there have dimension at most two. See Aschbacher, p. 738.',
'This is the conclusion of one branch. The omitted hypotheses include simplicity, noncommutativity, characteristic 2-type and a condition on the smaller simple sections.']),
'hall':('hpcode','The pairing criterion in Lean','{A complete mapping exists} {exactly when} {the Sylow condition holds}.','{HasCompleteMapping G} {↔} {IsGood G}',[
'Two lists must each contain every element once, the partners and the resulting products. The C₇ table shows an example.',
'Both directions matter. Hall and Paige proved necessity. The reverse direction required the long reduction to cases.',
'The term IsGood packages the condition on Sylow 2-subgroups. A trivial subgroup or a noncyclic subgroup qualifies.']),
'tutte':('tcode','The spectrum in Lean','If {the characteristic polynomial matches the Tutte 12-cage’s}, the graph is {isomorphic to that cage}.','{(G.adjMatrix ℝ).charpoly =\n  (cage.adjMatrix ℝ).charpoly} …\nNonempty ({G ≃g cage})',[
'Each root is an eigenvalue. Equality of these polynomials encodes the eigenvalues with multiplicity.',
'The final symbol asks for a bijection of the vertices that preserves adjacency in both directions. The geometric uniqueness theorem makes that conclusion possible.'])}
data['unbalanced']=('ugtcode','Recognizing the group in Lean','Under the stated group hypotheses, take {an involution z}. If {its centralizer has nontrivial odd core}, then G is {of odd Lie type} {or} {isomorphic to an alternating group of degree n ≥ 7 with n ≡ 3 mod 4}.',
'… (z : G) (hz : {orderOf z = 2})\n(hunbal : {CFSG.oddCore (Subgroup.centralizer (&lcub;z&rcub; : Set G)) ≠ ⊥}) :\n{CFSG.Blueprint.OddLieType G} {∨}\n{∃ n : ℕ, 7 ≤ n ∧ n % 4 = 3 ∧ Nonempty (G ≃* alternatingGroup (Fin n))}',[
'The element z belongs to G and has order two. In the example above, the field involution is an automorphism of PSL₂(49). The example tests a separate step in the old proof.',
'The centralizer consists of the elements of G that commute with z. The braces around z denote a singleton set. The symbol ⊥ denotes the trivial subgroup. The assumption says that the largest normal subgroup of odd order in the centralizer contains more than the identity.',
'The field characteristic in this alternative is an odd prime. The group itself can have even order.',
'Lean uses inclusive disjunction here. Either conclusion suffices.',
'The witness n must meet both numerical tests. The remainder on division by four is three. Nonempty supplies existence of an isomorphism, without fixing a particular one.'])
from scope import scopes
from lean_reader import parallel
def reading(k,sources,expanded=False):
    r,label,prose,lean,notes=data[k]
    return f'''<details class="reading" {"open" if expanded else ""}><summary><span class="feather">✧</span>{label}</summary><div class="paired"><p class="readcue">Select a phrase in either text to see its counterpart.</p>{parallel(prose,lean,notes)}
    <details class="scope"><summary>Full statement in words</summary><p>{scopes[k]}</p></details><div class="prooflink"><a href="{sources[r]["url"]}" target="_blank" rel="noopener">Read the Lean source</a> · Excerpt [[{r}]]</div></div></details>'''
letter='''<figure class="facsimile"><a href="assets/letter.jpg" target="_blank" title="Open the complete final page"><img loading="lazy" alt="The last lines of Galois’s letter, signed E. Galois, 29 May 1832" src="assets/letter.jpg"></a>
<figcaption>Évariste Galois to Auguste Chevalier, 29 May 1832. <a href="assets/letter.jpg" target="_blank">Full page</a>[[ink]]</figcaption></figure>'''
def diptych(sources):
    return '''<section class="diptych" id="letter"><div class="hand"><div class="kicker">Paris &nbsp;·&nbsp; 29 May 1832</div>
<blockquote lang="fr">«&nbsp;Après cela il se trouvera, j’espère, des gens qui trouveront leur profit à déchiffrer tout ce gâchis.&nbsp;»</blockquote>
'''+letter+'''<p>“After that, I hope someone will find it worth their while to decipher all this muddle.” Galois wrote this near the end of his letter. Earlier he had singled out three exceptional primes in a question about equations.[[letter ink ax]]</p></div>
<div class="machine"><div class="kicker">Lean 4 &nbsp;·&nbsp; December 2026</div><h2>The same three primes</h2>
<p>Find 7 between 5 and 11 in the first line. Lean takes these three cases as a hypothesis. For each one, the conclusion gives a subgroup of index <i>p</i>. The full statement also rules out a smaller index for any proper subgroup.[[galcode prime3]]</p>
'''+reading('galois',sources,True)+'''</div></section>'''
