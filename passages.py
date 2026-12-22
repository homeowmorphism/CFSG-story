"""Line-checked definitions and intermediate steps used within the articles."""
mathbase='https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/'
libraries={
  "Lagrange": "GroupTheory/Coset/Card",
  "Centralizer": "GroupTheory/Subgroup/Centralizer",
  "AltSimple": "GroupTheory/SpecificGroups/Alternating/Simple",
  "AltGroup": "GroupTheory/SpecificGroups/Alternating",
  "CyclicSub": "GroupTheory/SpecificGroups/Cyclic/Subgroup",
  "PowerOrder": "GroupTheory/OrderOfElement",
  "GroupSub": "Algebra/Group/Subgroup/Defs",
  "ZDefs": "Data/ZMod/Defs",
  "MulEquiv": "Algebra/Group/Equiv/Defs",
  "JordanHolder": "Order/JordanHolder",
  "OrbitStab": "GroupTheory/GroupAction/Quotient",
  "ConjAct": "GroupTheory/GroupAction/ConjAct",
  "GIndex": "GroupTheory/Index",
  "LinearMap": "Algebra/Module/LinearMap/Defs"
}
paths={mathbase+part+'.lean':k for k,part in libraries.items()}
byname={key:path for path,key in paths.items()}
passages={}
def passage(key,title,hint,filename,a,b,*more):
    src=lambda f:byname.get(f,f)
    passages[key]=(title,hint,[('Source',src(filename),a,b)]+[(t,src(f),x,y) for t,f,x,y in more])
part='CFSG/Assembly/Reduction'
vocab='CFSG/Open/LocalVocabulary'
spor='CFSG/Blueprint/NativeSporadic'
cat='CFSG/Milestones/CAT_native_realization'
mc='CFSG/Sporadic/Mathieu/M11'
passage('residues','Seven positions','Set n to 7 in this theorem. Fintype.card counts the elements of ZMod 7, represented by 0 to 6.','ZDefs',162,165,('Residues','ZDefs',138,140),('Prime order',cat,34,37))
passage('lagrange','Lagrange’s theorem','Read ∣ as “divides”. The cosets of s all have the same size as s. Counting the whole group by cosets gives this divisibility.','Lagrange',72,73,('Counting cosets','Lagrange',56,58),('Prime order','CyclicSub',88,92))
passage('generates','One step reaches everything','Take p = 7. A step g other than the identity generates every position. Lean writes repeated steps as powers. The symbol ⊤ means the whole group.','CyclicSub',115,118,('Reach any point','CyclicSub',108,112),('Subgroups','CyclicSub',88,92))
passage('primeonly','Two possible subgroups','With prime order the only divisors are one and the prime itself. The code uses Lagrange’s theorem and translates those two sizes into the two possible subgroups.','CyclicSub',88,92,('Lagrange','Lagrange',72,73),('Cyclic case',cat,34,37))
passage('normal','A normal subgroup','Take n in the subgroup H. For every group element g, conjugating n by g must keep the result inside H.','GroupSub',601,603,('If all elements commute','GroupSub',623,624))
passage('abeliannormal','Commuting elements','If every pair commutes, gng⁻¹ reduces to n. Lean uses this cancellation to show that any subgroup H is normal.','GroupSub',623,624,('Normality','GroupSub',601,603),('Simple case','@simpledef',69,70))
passage('commutes','Do the moves commute?','The proof first tests whether a * b = b * a for every pair. If that holds, hab settles the commutative case. Otherwise it gets two elements witnessing the failure.',part,63,65,('Abelian case','CFSG/Assembly/InCatalog',12,20))
passage('muliso','Relabeling a group','An isomorphism f is a bijection. Applying it after multiplication gives exactly the same result as multiplying the two images.','MulEquiv',223,224,('Definition','MulEquiv',71,73),('Classification','@tau',54,56))
passage('altdef','Even permutations','A permutation belongs to the alternating group exactly when its sign is +1. Every swap reverses the sign.','AltGroup',89,90,('Definition','AltGroup',72,73))
passage('altcount','Why sixty?','For at least two letters, half the permutations are even. On five letters this gives 5! ÷ 2 = 60.','AltGroup',136,138,('Half of all permutations','AltGroup',128,130))
passage('altsimple','The bound of five','Here is the theorem Axiom calls. The first field proves nontriviality. The second shows that the only normal subgroups are the two extremes.','AltSimple',200,206,('Axiom’s use',cat,39,41))
passage('ordinal','Undoing a move','Set the prime p to 2. The equivalence says exactly that the square is the identity while the element itself is not.','PowerOrder',513,518,('Existence',part,74,76))
passage('central','The centralizer of one element','Lean calls the element g and the candidate k. Membership is equivalent to the products kg and gk being equal.','Centralizer',53,56,('Any set','Centralizer',36,37))
passage('center','When everything commutes with t','Take s to be the singleton containing t. The centralizer is the whole group exactly when t belongs to the center.','Centralizer',80,81)
passage('classsize','The size of a conjugacy class','The index of the centralizer counts distinct conjugates. For the illustrated double swap the index is 60 ÷ 4 = 15. The calculation of four is on the page.','GIndex',962,965,('Index formula','GIndex',360,361),('Orbit and stabilizer','OrbitStab',184,187))
passage('conjugacy','Conjugacy classes','The orbit of g under conjugation consists precisely of its conjugates. The stabilizer is its centralizer.','ConjAct',212,220,('Counting the class','OrbitStab',414,422))
passage('local','A local subgroup','Membership in the normalizer means conjugation preserves subgroup membership in both directions. Axiom uses this definition for a nontrivial subgroup of order a power of two.','GroupSub',684,685,('2-local case',vocab,20,21))
passage('index','Counting cosets','The index of H in G is the number of cosets. Multiplying it by the order of H recovers the order of G.','GIndex',55,56,('Product formula','GIndex',360,361))
passage('stabilizer','Fixing a point','When the action is transitive, the orbit is the entire set X. The subgroup fixing x therefore has index equal to the number of points.','GIndex',949,956,('Orbit and stabilizer','OrbitStab',184,187))
passage('linear','Lines and addition','The field is 𝔽₂ in this picture. The condition map_add says why the image of the third point remains the sum of the other two.','LinearMap',69,74)
passage('tags','Classical groups','The six tags correspond to the linear, unitary, symplectic and three orthogonal series. The next definitions describe the exceptional constructions.','CFSG/Blueprint/Catalog',14,21,('Lie models','CFSG/Blueprint/Catalog',137,141))
passage('two_rank','How many independent involutions?','At p = 2 the relevant subgroup is commutative and every element squares to the identity. Its size is 2 to the power k. The largest possible k is the 2-rank.',vocab,12,18)
passage('evenrank','Even rank','The proof looks inside 2-local subgroups H, takes ranks at odd primes p and uses the largest rank it finds.',vocab,36,37,('2-local subgroups',vocab,20,21),('Case split',part,50,56))
passage('chartwo','Characteristic 2-type','For each 2-local subgroup H, the elements of H centralizing its largest normal 2-subgroup must lie in that 2-subgroup.',vocab,32,34,('2-local subgroups',vocab,20,21))
passage('smaller','Simple quotients','KProperNonab asks for catalogue membership of each noncommutative simple quotient of a proper subgroup K. This is where the induction on size enters.','CFSG/Foundations/KCore',35,38,('Size argument',part,91,98))
passage('mgen','The two generators','Lean labels the points 0 through 10. Subtract one from every label in the illustration to read the same two permutations here. Their closure is M₁₁.',mc,13,18,('Definition',spor,29,31))
passage('msimple','Simplicity of M₁₁','This is Axiom’s proof from the permutation data. The class-size calculation in the browser gives a separate argument for this example.',mc,41,47,('Permutation data',mc,34,39))
passage('mathieus','Five Mathieu groups','Each of the five names calls a separate simplicity theorem. For M₁₁ the group is generated by two permutations on eleven letters.',cat,55,59,('M₁₁',mc,41,47))
passage('monster','Existence of the Monster','The theorem gives a finite simple group of the specified Monster order and describes its two classes of involutions. The source treats the existence problem through recognition.','CFSG/Milestones/CL_LIT_Monster_existence_Griess_Conway',16,22,('Existence theorem','CFSG/Milestones/CL_LIT_Monster_existence_Griess_Conway',44,47))
passage('jordan','The Jordan–Hölder theorem','This is the abstract theorem for a Jordan–Hölder lattice. For subgroup series, matching successive intervals means matching the quotient groups up to isomorphism. The excerpt shows the opening of the induction.','JordanHolder',455,459,('Matching factors','JordanHolder',266,269))
passage('hallnecessity','The necessary condition','Hall and Paige proved this direction first. A complete mapping implies the condition on Sylow 2-subgroups. The equivalence also includes the converse.','@hpcode',60,61,('Both directions','@hpcode',69,71))
passage('cage','The geometry of the cage','The graph on 126 vertices is connected and bipartite. Every vertex has degree three, and every cycle has length at least twelve.','@tcode',22,24,('Recognition','@tcode',27,31))
passage('evenorder','Why the order is even','Suppose the order were odd. Feit–Thompson would give solvability, hence commutativity for a simple group. This contradicts the choice of the group.',part,65,68,('Odd order','@oddlean',11,13))

# The code expression is matched verbatim in the pinned extract. A phrase can
# occur in several articles with different surrounding examples.
terms={
 'cyclic':[
  ('p.Prime','The hypothesis is that p is prime. It holds for the seven-point circle and fails for the six-point circle.'),
  ('Multiplicative (ZMod p)','ZMod p gives the residues modulo p. Multiplicative lets the proof write the addition of these residues as a group product.'),
  ('IsSimpleGroup','Axiom gets simplicity from the prime number of elements. The count appears in the last line.'),
  ('Nat.card_zmod','The number of residues modulo p is p. This closes the prime-cardinality argument.')],
 'alternating':[
  ('5 ≤ n','Five letters is the lower bound in the theorem. On four letters the double swaps and the identity form a proper normal subgroup.'),
  ('alternatingGroup (Fin n)','Fin n supplies n letters, starting with zero. The group consists of their even permutations.'),
  ('IsSimpleGroup','Simplicity means that the group is nontrivial and has only two normal subgroups.')],
 'lie':[
  ('StatedLieAdmissible t n p f','The hypothesis restricts the type t, its parameter n and the field size p to the power f.'),
  ('∃ (G : Type) (_ : Group G)','The proof must supply a group G. The symbol ∃ asserts that at least one such group exists.'),
  ('CFSG.Blueprint.LieModel G t n p f','G must realize the chosen type and parameters. Existence alone would say too little without this condition.')],
 'sporadic':[
  ('s : TauCeti.SporadicName','The variable s ranges over the list of 26 names. The picture uses the entry for M₁₁.'),
  ('nativeCarrier s','The carrier is the actual collection of group elements attached to the name. For M₁₁ its elements are permutations of eleven letters.'),
  ('IsSimpleGroup','The proof checks simplicity for every name. Its first case is the Baby Monster.')],
 'm11':[('Nat.card NativeSporadic.M11 = 7920','The group has 7,920 elements. Each is a permutation of eleven points.')],
 'galois':[('p = 5 ∨ p = 7 ∨ p = 11','The alternatives are precisely the three primes in Galois’s letter.'),('H.index = p','Some proper subgroup has index p. Acting on its cosets gives a transitive action on p points.'),('p ≤ H.index','Every proper subgroup has index at least p. For p = 7, no transitive action on two through six points is possible.')],
 'odd':[('Finite G','The theorem applies to every finite group.'),('Odd (Nat.card G)','Nat.card counts the elements. This hypothesis says the number is odd.'),('Group.IsSolvable G','Solvability is the conclusion of the Feit–Thompson theorem.')],
 'simple':[('Nontrivial G','A simple group must have more than one element.'),('H.Normal','Only normal subgroups H enter the test.'),('H = ⊥ ∨ H = ⊤','The alternatives are the identity subgroup and the whole group.')],
 'graph':[('orderOf t = 2','Each vertex represents a group element of order two.'),('(s : G) * t = t * s','Two different vertices are joined when their elements commute.')],
 'hall':[('HasCompleteMapping G','A bijection pairs each element x with a partner, and the resulting products must also give a bijection.'),('↔','The equivalence asserts both necessity and sufficiency.'),('IsGood G','The Sylow 2-subgroups must be trivial or noncyclic.')]
}
# In simple clauses, emphasize the exact subexpression supporting the text.
focus={
 'normal':'g * n * g⁻¹ ∈ H','lagrange':'Nat.card s ∣ Nat.card α','central':'Commute k g',
 'commutes':'a * b = b * a','residues':'Fintype.card (ZMod n) = n','generates':'Submonoid.powers g = ⊤',
 'primeonly':'H = ⊥ ∨ H = ⊤','abeliannormal':'H.Normal','altdef':'sign f = 1',
 'altcount':'(card α).factorial / 2','altsimple':'5 ≤ Nat.card α','muliso':'f (x * y) = f x * f y',
 'linear':'f (x + y) = f x + f y','classsize':'(Subgroup.centralizer {g}).index = (conjugatesOf g).ncard',
 'index':'Nat.card (G ⧸ H)','stabilizer':'(stabilizer G x).index = Nat.card X','ordinal':'x ^ p = 1 ∧ x ≠ 1',
 'involution':'orderOf t = 2','evenorder':'Even (Nat.card G)','mgen':'Subgroup.closure {m11gA, m11gB}',
 'jordan':'Equivalent s₁ s₂','local':'g * h * g⁻¹ ∈ H','induction':'Nat.strong_induction_on',
 'qt':'evenRank G ≤ 2','monster':'Nat.card G = monsterOrder','center':'s ⊆ center G',
 'disconnected':'¬ (involutionGraph G).Preconnected','msimple':'IsSimpleGroup NativeSporadic.M11'
}
