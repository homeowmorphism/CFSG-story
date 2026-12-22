"""Compile the marginal Lean reader from exact line ranges at pinned repositories."""
import json,re
from pathlib import Path
from lean_reader import source_slice, opener, panel, mark_proofs as render_claims
from scope import scopes
from passages import passages,terms as phrases,paths,focus

cat='CFSG/Milestones/CAT_native_realization'
final='CFSG/Milestones/CFSG_classification'
reduce='CFSG/Assembly/Reduction'
mat='CFSG/Sporadic/Mathieu/M11'
family=('Four constructions',final,4633,4648)
catalog=('The induction step',reduce,58,79)
# Short readings of the additional sources that can be opened from a claim.
other_readings={
 'Use in the proof':'The assumption [IsSimpleGroup G] is where the definition enters the classification theorem.',
 'Even order':'If the order were odd, the odd-order theorem would make G solvable. A solvable simple group is commutative, contradicting the choice of G.',
 'Full argument':'Read the surrounding argument, including the hypotheses used in this step.',
 'Exact index':'For fields of order 5, 7 or 11 the least index of a proper subgroup is exactly the field size.',
 'Full clause':'The conclusion lists finiteness, nontriviality and simplicity separately. The proof obtains nontriviality from simplicity.',
 'Four constructions':'The four clauses after the equivalence cover the cyclic, alternating, Lie and sporadic constructions in turn.',
 'Construction':'First find a model with the given parameters. A second theorem proves that the model is finite, nontrivial and simple.',
 'Simplicity':'The conclusion is that the indicated group is finite, nontrivial and simple. The proof uses the model or its defining data.',
 'M₁₁':'The proof for the Mathieu group of degree eleven uses a check of the data for its permutation representation.',
 'Other names':'The proof splits by name. Each branch calls the corresponding result for a particular sporadic group.',
 'Generators':'The two permutations act on the labels 0 through 10. Their closure is the subgroup they generate.',
 'Prime powers':'This theorem asks when some proper subgroup has index below the field size plus one. The answer includes the nonprime field size 9.',
 'Underlying result':'Oddness is the only restriction on the size of the finite group. The last line invokes the proof of solvability.',
 'The induction step':'The proof tests commutativity, connectivity of the involution graph and 2-rank. The named hypotheses supply the conclusions of the individual cases.',
 'Rank cases':'The three possibilities for evenRank are at most two, exactly three, and at least four.',
 'Membership':'The same hypotheses also give membership in the catalogue. The conjunction in the conclusion records both results.',
 'Classification':'This is the classification proof that the Hall–Paige argument takes as an input.',
 'Geometry':'The geometric recognition theorem uses additional hypotheses. These are established in the argument from the spectrum.',
 'Converse':'In the reverse direction the proof begins with a prime and proves simplicity by counting residues.',
 'The nine inputs':'The lines following Assembly.InCatalog supply the nine results that the general induction uses.',
 'The inputs':'Axiom specializes the general classification argument to the predicate InCatalog and supplies nine results.',
 'Disconnected case':'Two vertices with no path between them give separate components. Their separation lets the proof recognize the group.',
 'Proof inputs':'The first result establishes coverage. The next four supply the conclusions for each class.',
 'Coverage':'This proof gives every finite simple group an entry on the list. Realizing the entries is a separate question.'
}

def entries():
    groups={
    'statement':('The classification','An entry i names a group. The last line asks for an isomorphism from G to that group.',[
        ('Statement','@tau',54,56),('Four classes','@tau',41,45),('Axiom’s proof','CFSG/Statement',4923,4936)]),
    'simple':('A simple group','Nontrivial excludes the one-element group. If H is normal, the last line leaves only two choices. The symbol ⊥ denotes the identity subgroup and ⊤ the whole group.',[
        ('Definition','@simpledef',37,39),('Use in the proof','CFSG/Statement',4923,4936)]),
    'involution':('An element of order two','In the noncommutative case odd order would force solvability, a contradiction. Since two divides the group order, Cauchy’s theorem supplies an element of order two.',[
        ('Order two',reduce,74,76),('Even order',reduce,65,68),('Full argument',reduce,58,79)]),
    'smallaction':('An action on fewer letters','A transitive action on at least two and fewer than q + 1 letters gives a proper point stabilizer of that index. Conversely, the group acts transitively on the cosets of any such subgroup. Among the six field sizes on the right, the primes at least five are 5, 7 and 11.',[
        ('All field sizes','@galcode',16,22),('Exact index','@prime3',28,32)]),
    'cyclic':('Prime order','The last line counts the residues. A group of prime order is simple, so this works for every prime p.',[
        ('Simplicity',cat,34,37),('Full clause',cat,89,94),family]),
    'alternating':('Even permutations','The bound 5 ≤ n supplies the number of letters required by alternatingGroup.isSimpleGroup. The diagram is the case n = 5.',[
        ('Simplicity',cat,39,41),('Full clause',cat,96,101),family]),
    'lie':('Groups of Lie type','The hypothesis h restricts the parameters. The conclusion supplies a finite simple group with the required model.',[
        ('Existence',cat,43,48),('Construction','CFSG/LieType/Catalog/Realization',23,30),('Simplicity','CFSG/LieType/Catalog/Realization',12,21),family]),
    'sporadic':('The sporadic groups','Each name selects a group. The first split separates the Baby Monster. The other names have their own proofs.',[
        ('All names',cat,102,110),('M₁₁',mat,41,47),('Other names',cat,51,87),family]),
    'm11':('The order of M₁₁','The two permutations generate 7,920 distinct moves on eleven points. Lean starts the labels at zero. The order and simplicity have separate proofs.',[
        ('Cardinality',mat,34,39),('Generators',mat,13,18),('Simplicity',mat,41,47)]),
    'galois':('Galois’s three primes','For the three primes in hp, the proof supplies a proper subgroup of index p and rules out smaller indices. The prime-power statement is separate.',[
        ('Exact index','@prime3',28,32),('Prime powers','@galcode',16,22)]),
    'odd':('The odd-order theorem','The proof uses the Feit–Thompson theorem. The conclusion for finite noncommutative simple groups follows separately, by contradiction.',[
        ('Solvability','@oddlean',11,13),('Underlying result','CFSG/FeitThompson/OddOrderTheorem',14,16),catalog]),
    'qt':('The quasithin case','The bound on evenRank is one of several assumptions. The last two lines reduce this case to a recognition theorem.',[
        ('Quasithin','@qtlean',1874,1879),('Rank cases',reduce,50,56)]),
    'unbalanced':('Unbalanced groups','Under the given hypotheses, the conclusion allows odd Lie type or certain alternating groups. The second result also proves catalogue membership.',[
        ('Recognition','@ugtcode',2458,2467),('Membership','@ugtcode',2469,2480)]),
    'hall':('Complete mappings','The double arrow means both directions. The proof passes the classification theorem as an argument.',[
        ('Equivalence','@hpcode',69,71),('Classification','@result',10,13)]),
    'tutte':('The Tutte 12-cage','Equal characteristic polynomials imply the graphs are isomorphic. The argument relies on a geometric uniqueness result.',[
        ('Spectrum','@tcode',55,58),('Geometry','@tcode',27,32)]),
    'abelian':('The commutative case','Every finite simple commutative group is cyclic of prime order. The proof obtains primality and then constructs an isomorphism to the residues.',[
        ('Identification','CFSG/Assembly/InCatalog',10,20),('Converse',cat,34,37)]),
    'induction':('Smaller groups','In the classification proof, strong induction on size justifies using the list for smaller simple groups. Here C stands for the target catalogue predicate.',[
        ('Induction',reduce,85,90),('Full argument',reduce,81,98),('The nine inputs','CFSG/Statement',4923,4936)]),
    'graph':('Commuting involutions','The vertices have order two. Two distinct vertices are joined when the products in the two orders coincide.',[
        ('Definition','CFSG/Assembly/Defs',35,36),('Disconnected case','CFSG/Assembly/Disconnected',65,75)]),
    'disconnected':('A disconnected graph','The proof uses even order, which follows here from Feit–Thompson. The hypothesis hdisc says some vertices cannot be joined. The conclusion is that G is on the list.',[
        ('Recognition','CFSG/Assembly/Disconnected',65,75),catalog]),
    'cases':('Dividing the proof into cases','For a finite simple group, the induction hypothesis and the nine named inputs suffice. Look for the tests hcomm, hpre and twoRank.',[
        catalog,('The inputs','CFSG/Statement',4923,4936),('Rank cases',reduce,50,56)]),
    'realization':('The catalogue theorem','This result states a two-way characterization and gives the four realization clauses. The classification proposition alone asks for coverage.',[family,('Proof inputs',final,4626,4630),('Coverage','@result',10,13)])}
    groups.update(passages)
    groups['lowrank']=('Low 2-rank','The proof constructs catalogue entries from a list of possible isomorphism types. The alternating and sporadic branches occur in the same argument.',[('Low rank','CFSG/Assembly/LowTwoRank',51,68)])
    return groups

def compile_reader(sources,core,cache=None):
    path=Path('extracts.json')
    old={} if cache else json.loads(path.read_text())
    result={}
    snippets={}
    aliases={'Solution':'proof','Classification':'classification','CTU_KProper_simple_unbalanced_recognition':'ctu'}
    for key,(title,hint,segments) in entries().items():
        group={'title':title,'hint':hint,'scope':scopes.get(key,''),'sections':[]}
        for label,f,a,b in segments:
            base=f if f in paths else sources[f[1:]]['url'].split('#')[0] if f.startswith('@') else core.replace('/tree/','/blob/')+'/'+f+'.lean'
            url=base+f'#L{a}-L{b}'
            if cache:
                stem=base.split('/')[-1][:-5]
                local={'@tau':'TauStatement','@simpledef':'MathSimple'}.get(f,aliases.get(stem,stem))
                local=paths.get(base,local)
                snippets[url]=source_slice((Path(cache)/(local+'.lean')).read_text(),url)
            else:snippets[url]=old[url]
            group['sections'].append([label,url])
            if key not in passages and key!='statement' and len(group['sections'])>1:
                group.setdefault('notes',{})[label]=other_readings[label]
        if key=='statement':
            from reading import data
            terms=re.findall(r'\{([^}]+)\}',data['statement'][3])
            group['gloss']=list(zip(terms,data['statement'][4]))+[
                ('.cyclic p _','For a prime p the group consists of residues modulo p. Multiplicative lets the proof use multiplication notation for addition.'),
                ('.alternating degree _','The degree is the number of letters. The index already includes the lower bound of five. Fin degree supplies the letters.'),
                ('.lie index','The Lie index specifies a construction and its parameters. Its Group field supplies the group used here.'),
                ('.sporadic name','The name picks one of the 26 sporadic groups. The theorem uses the group attached to that name.')]
            group.update(defaultWord=4,relatedWords={3:[5,6,7,8]},backTitle='the theorem',
                notes={'Statement':'The last line says there is a group on the list isomorphic to G.',
                       'Four classes':'The four lines tell Lean which group to use for each kind of entry.',
                       'Axiom’s proof':'Axiom proves the result for groups in Type by supplying nine results to an induction argument. The proof entry point extends it to every universe.'})
            group['gloss']=[('['+t+']' if i in (1,2) else t,m,int(i>=5))
                            for i,(t,m) in enumerate(group['gloss'])]
            group['related']=['Axiom',sources['result']['url']]
        if key in phrases:
            group['gloss']=phrases[key]
            for phrase,_ in phrases[key]:
                assert phrase in snippets[group['sections'][0][1]],(key,phrase)
        if key in focus:
            group['focus']=focus[key]
            assert focus[key] in snippets[group['sections'][0][1]],(key,focus[key])
        related=next((url for _,url in group['sections'] if '/AxiomMath/' in url),None)
        if related: group.setdefault('related',['Axiom',related])
        group['exampleNote']='Editable Mathlib exercise. Select a #print line to see a definition.'
        result[key]=group
    if cache:path.write_text(json.dumps(snippets,ensure_ascii=False,indent=1)+'\n')
    return result,snippets

available=entries().keys()
def mark_proofs(body):
    return render_claims(body,available)
aside=panel('references.html#library')
