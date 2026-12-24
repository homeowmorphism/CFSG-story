;(()=>{
'use strict'
const folios={"statement": {"title": "The classification", "hint": "An entry i names a group. The last line asks for an isomorphism from G to that group.", "sections": [["Statement", "https://github.com/TauCetiProject/TauCeti/blob/d91980bdc255e6e50506be147ad9bcb88eb9fcc0/TauCeti/GroupTheory/SpecificGroups/CFSG/Classification.lean#L54-L56"], ["Four classes", "https://github.com/TauCetiProject/TauCeti/blob/d91980bdc255e6e50506be147ad9bcb88eb9fcc0/TauCeti/GroupTheory/SpecificGroups/CFSG/Classification.lean#L41-L45"], ["Axiom’s proof", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Statement.lean#L4923-L4936"]], "gloss": [["∀ (G : Type u) [Group G]", "Take any type G equipped with a group operation. The letter u records its universe level. The remaining brackets give the hypotheses.", 0], ["[Finite G]", "The group has only finitely many elements. Lean records that assumption in brackets.", 0], ["[IsSimpleGroup G]", "The only normal subgroups are the trivial subgroup and the full group. Simplicity also excludes the one-element group.", 0], ["∃ i : CFSGIndex", "There must be at least one choice of index i. The same abstract group can have several descriptions.", 0], ["Nonempty (G ≃* i.Group)", "G ≃* i.Group means a bijection that preserves products. Nonempty says one exists.", 0], [".cyclic p _", "For a prime p the group consists of residues modulo p. Multiplicative lets the proof use multiplication notation for addition.", 1], [".alternating degree _", "The degree is the number of letters. The index already includes the lower bound of five. Fin degree supplies the letters.", 1], [".lie index", "The Lie index specifies a construction and its parameters. Its Group field supplies the group used here.", 1], [".sporadic name", "The name picks one of the 26 sporadic groups. The theorem uses the group attached to that name.", 1]], "defaultWord": 4, "relatedWords": {"3": [5, 6, 7, 8]}, "backTitle": "the theorem", "notes": {"Statement": "The last line says there is a group on the list isomorphic to G.", "Four classes": "The four lines tell Lean which group to use for each kind of entry.", "Axiom’s proof": "Axiom proves the result for groups in Type by supplying nine results to an induction argument. The proof entry point extends it to every universe."}}, "simple": {"title": "A simple group", "hint": "Nontrivial excludes the one-element group. If H is normal, the last line leaves only two choices. The symbol ⊥ denotes the identity subgroup and ⊤ the whole group.", "sections": [["Definition", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/Subgroup/Simple.lean#L37-L39"], ["Use in the proof", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Statement.lean#L4923-L4936"]], "notes": {"Use in the proof": "The assumption [IsSimpleGroup G] is where the definition enters the classification theorem."}, "gloss": [["Nontrivial G", "A simple group must have more than one element."], ["H.Normal", "Only normal subgroups H enter the test."], ["H = ⊥ ∨ H = ⊤", "The alternatives are the identity subgroup and the whole group."]]}, "involution": {"title": "An element of order two", "hint": "In the noncommutative case odd order would force solvability, a contradiction. Since two divides the group order, Cauchy’s theorem supplies an element of order two.", "sections": [["Order two", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Assembly/Reduction.lean#L74-L76"], ["Even order", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Assembly/Reduction.lean#L65-L68"], ["Full argument", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Assembly/Reduction.lean#L58-L79"]], "notes": {"Even order": "If the order were odd, the odd-order theorem would make G solvable. A solvable simple group is commutative, contradicting the choice of G.", "Full argument": "Read the surrounding argument, including the hypotheses used in this step."}, "focus": "orderOf t = 2"}, "smallaction": {"title": "An action on fewer letters", "hint": "A transitive action on at least two and fewer than q + 1 letters gives a proper point stabilizer of that index. Conversely, the group acts transitively on the cosets of any such subgroup. Among the six field sizes on the right, the primes at least five are 5, 7 and 11.", "sections": [["All field sizes", "https://github.com/AxiomMath/CFSG-applications/blob/15cab20add0a9f7ebe69fa8907e8b8f20267049f/unconditional/CFSGOutsideClean/GaloisMinimalDegree.lean#L16-L22"], ["Exact index", "https://github.com/AxiomMath/CFSG-applications/blob/15cab20add0a9f7ebe69fa8907e8b8f20267049f/unconditional/CFSGOutsideClean/GaloisMinimalDegree.lean#L28-L32"]], "notes": {"Exact index": "For fields of order 5, 7 or 11 the least index of a proper subgroup is exactly the field size."}}, "cyclic": {"title": "Prime order", "hint": "The last line counts the residues. A group of prime order is simple, so this works for every prime p.", "sections": [["Simplicity", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Milestones/CAT_native_realization.lean#L34-L37"], ["Full clause", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Milestones/CAT_native_realization.lean#L89-L94"], ["Four constructions", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Milestones/CFSG_classification.lean#L4633-L4648"]], "notes": {"Full clause": "The conclusion lists finiteness, nontriviality and simplicity separately. The proof obtains nontriviality from simplicity.", "Four constructions": "The four clauses after the equivalence cover the cyclic, alternating, Lie and sporadic constructions in turn."}, "gloss": [["p.Prime", "The hypothesis is that p is prime. It holds for the seven-point circle and fails for the six-point circle."], ["Multiplicative (ZMod p)", "ZMod p gives the residues modulo p. Multiplicative lets the proof write the addition of these residues as a group product."], ["IsSimpleGroup", "Axiom gets simplicity from the prime number of elements. The count appears in the last line."], ["Nat.card_zmod", "The number of residues modulo p is p. This closes the prime-cardinality argument."]]}, "alternating": {"title": "Even permutations", "hint": "The bound 5 ≤ n supplies the number of letters required by alternatingGroup.isSimpleGroup. The diagram is the case n = 5.", "sections": [["Simplicity", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Milestones/CAT_native_realization.lean#L39-L41"], ["Full clause", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Milestones/CAT_native_realization.lean#L96-L101"], ["Four constructions", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Milestones/CFSG_classification.lean#L4633-L4648"]], "notes": {"Full clause": "The conclusion lists finiteness, nontriviality and simplicity separately. The proof obtains nontriviality from simplicity.", "Four constructions": "The four clauses after the equivalence cover the cyclic, alternating, Lie and sporadic constructions in turn."}, "gloss": [["5 ≤ n", "Five letters is the lower bound in the theorem. On four letters the double swaps and the identity form a proper normal subgroup."], ["alternatingGroup (Fin n)", "Fin n supplies n letters, starting with zero. The group consists of their even permutations."], ["IsSimpleGroup", "Simplicity means that the group is nontrivial and has only two normal subgroups."]]}, "lie": {"title": "Groups of Lie type", "hint": "The hypothesis h restricts the parameters. The conclusion supplies a finite simple group with the required model.", "sections": [["Existence", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Milestones/CAT_native_realization.lean#L43-L48"], ["Construction", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/LieType/Catalog/Realization.lean#L23-L30"], ["Simplicity", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/LieType/Catalog/Realization.lean#L12-L21"], ["Four constructions", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Milestones/CFSG_classification.lean#L4633-L4648"]], "notes": {"Construction": "First find a model with the given parameters. A second theorem proves that the model is finite, nontrivial and simple.", "Simplicity": "The conclusion is that the indicated group is finite, nontrivial and simple. The proof uses the model or its defining data.", "Four constructions": "The four clauses after the equivalence cover the cyclic, alternating, Lie and sporadic constructions in turn."}, "gloss": [["StatedLieAdmissible t n p f", "The hypothesis restricts the type t, its parameter n and the field size p to the power f."], ["∃ (G : Type) (_ : Group G)", "The proof must supply a group G. The symbol ∃ asserts that at least one such group exists."], ["CFSG.Blueprint.LieModel G t n p f", "G must realize the chosen type and parameters. Existence alone would say too little without this condition."]]}, "sporadic": {"title": "The sporadic groups", "hint": "Each name selects a group. The first split separates the Baby Monster. The other names have their own proofs.", "sections": [["All names", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Milestones/CAT_native_realization.lean#L102-L110"], ["M₁₁", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Sporadic/Mathieu/M11.lean#L41-L47"], ["Other names", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Milestones/CAT_native_realization.lean#L51-L87"], ["Four constructions", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Milestones/CFSG_classification.lean#L4633-L4648"]], "notes": {"M₁₁": "The proof for the Mathieu group of degree eleven uses a check of the data for its permutation representation.", "Other names": "The proof splits by name. Each branch calls the corresponding result for a particular sporadic group.", "Four constructions": "The four clauses after the equivalence cover the cyclic, alternating, Lie and sporadic constructions in turn."}, "gloss": [["s : TauCeti.SporadicName", "The variable s ranges over the list of 26 names. The picture uses the entry for M₁₁."], ["nativeCarrier s", "The carrier is the actual collection of group elements attached to the name. For M₁₁ its elements are permutations of eleven letters."], ["IsSimpleGroup", "The proof checks simplicity for every name. Its first case is the Baby Monster."]]}, "m11": {"title": "The order of M₁₁", "hint": "The two permutations generate 7,920 distinct moves on eleven points. Lean starts the labels at zero. The order and simplicity have separate proofs.", "sections": [["Cardinality", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Sporadic/Mathieu/M11.lean#L34-L39"], ["Generators", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Sporadic/Mathieu/M11.lean#L13-L18"], ["Simplicity", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Sporadic/Mathieu/M11.lean#L41-L47"]], "notes": {"Generators": "The two permutations act on the labels 0 through 10. Their closure is the subgroup they generate.", "Simplicity": "The conclusion is that the indicated group is finite, nontrivial and simple. The proof uses the model or its defining data."}, "gloss": [["Nat.card NativeSporadic.M11 = 7920", "The group has 7,920 elements. Each is a permutation of eleven points."]]}, "galois": {"title": "Galois’s three primes", "hint": "For the three primes in hp, the proof supplies a proper subgroup of index p and rules out smaller indices. The prime-power statement is separate.", "sections": [["Exact index", "https://github.com/AxiomMath/CFSG-applications/blob/15cab20add0a9f7ebe69fa8907e8b8f20267049f/unconditional/CFSGOutsideClean/GaloisMinimalDegree.lean#L28-L32"], ["Prime powers", "https://github.com/AxiomMath/CFSG-applications/blob/15cab20add0a9f7ebe69fa8907e8b8f20267049f/unconditional/CFSGOutsideClean/GaloisMinimalDegree.lean#L16-L22"]], "notes": {"Prime powers": "This theorem asks when some proper subgroup has index below the field size plus one. The answer includes the nonprime field size 9."}, "gloss": [["p = 5 ∨ p = 7 ∨ p = 11", "The alternatives are precisely the three primes in Galois’s letter."], ["H.index = p", "Some proper subgroup has index p. Acting on its cosets gives a transitive action on p points."], ["p ≤ H.index", "Every proper subgroup has index at least p. For p = 7, no transitive action on two through six points is possible."]]}, "odd": {"title": "The odd-order theorem", "hint": "The proof uses the Feit–Thompson theorem. The conclusion for finite noncommutative simple groups follows separately, by contradiction.", "sections": [["Solvability", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Milestones/OO_odd_order_solvable.lean#L11-L13"], ["Underlying result", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/FeitThompson/OddOrderTheorem.lean#L14-L16"], ["The induction step", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Assembly/Reduction.lean#L58-L79"]], "notes": {"Underlying result": "Oddness is the only restriction on the size of the finite group. The last line invokes the proof of solvability.", "The induction step": "The proof tests commutativity, connectivity of the involution graph and 2-rank. The named hypotheses supply the conclusions of the individual cases."}, "gloss": [["Finite G", "The theorem applies to every finite group."], ["Odd (Nat.card G)", "Nat.card counts the elements. This hypothesis says the number is odd."], ["Group.IsSolvable G", "Solvability is the conclusion of the Feit–Thompson theorem."]]}, "qt": {"title": "The quasithin case", "hint": "The bound on evenRank is one of several assumptions. The last two lines reduce this case to a recognition theorem.", "sections": [["Quasithin", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Milestones/CLS_QTKE_classification.lean#L1874-L1879"], ["Rank cases", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Assembly/Reduction.lean#L50-L56"]], "notes": {"Rank cases": "The three possibilities for evenRank are at most two, exactly three, and at least four."}, "focus": "evenRank G ≤ 2"}, "unbalanced": {"title": "Unbalanced groups", "hint": "Under the given hypotheses, the conclusion allows odd Lie type or certain alternating groups. The second result also proves catalogue membership.", "sections": [["Recognition", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Milestones/CTU_KProper_simple_unbalanced_recognition.lean#L2458-L2467"], ["Membership", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Milestones/CTU_KProper_simple_unbalanced_recognition.lean#L2469-L2480"]], "notes": {"Membership": "The same hypotheses also give membership in the catalogue. The conjunction in the conclusion records both results."}}, "hall": {"title": "Complete mappings", "hint": "The double arrow means both directions. The proof passes the classification theorem as an argument.", "sections": [["Equivalence", "https://github.com/AxiomMath/CFSG-applications/blob/15cab20add0a9f7ebe69fa8907e8b8f20267049f/unconditional/CFSGOutsideClean/HallPaige.lean#L69-L71"], ["Classification", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/Comparator/Solution.lean#L10-L13"]], "notes": {"Classification": "This is the classification proof that the Hall–Paige argument takes as an input."}, "gloss": [["HasCompleteMapping G", "A bijection pairs each element x with a partner, and the resulting products must also give a bijection."], ["↔", "The equivalence asserts both necessity and sufficiency."], ["IsGood G", "The Sylow 2-subgroups must be trivial or noncyclic."]]}, "tutte": {"title": "The Tutte 12-cage", "hint": "Equal characteristic polynomials imply the graphs are isomorphic. The argument relies on a geometric uniqueness result.", "sections": [["Spectrum", "https://github.com/AxiomMath/CFSG-applications/blob/15cab20add0a9f7ebe69fa8907e8b8f20267049f/unconditional/CFSGOutsideClean/VanDamHaemersGD12.lean#L55-L58"], ["Geometry", "https://github.com/AxiomMath/CFSG-applications/blob/15cab20add0a9f7ebe69fa8907e8b8f20267049f/unconditional/CFSGOutsideClean/VanDamHaemersGD12.lean#L27-L32"]], "notes": {"Geometry": "The geometric recognition theorem uses additional hypotheses. These are established in the argument from the spectrum."}}, "abelian": {"title": "The commutative case", "hint": "Every finite simple commutative group is cyclic of prime order. The proof obtains primality and then constructs an isomorphism to the residues.", "sections": [["Identification", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Assembly/InCatalog.lean#L10-L20"], ["Converse", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Milestones/CAT_native_realization.lean#L34-L37"]], "notes": {"Converse": "In the reverse direction the proof begins with a prime and proves simplicity by counting residues."}}, "induction": {"title": "Smaller groups", "hint": "In the classification proof, strong induction on size justifies using the list for smaller simple groups. Here C stands for the target catalogue predicate.", "sections": [["Induction", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Assembly/Reduction.lean#L85-L90"], ["Full argument", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Assembly/Reduction.lean#L81-L98"], ["The nine inputs", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Statement.lean#L4923-L4936"]], "notes": {"Full argument": "Read the surrounding argument, including the hypotheses used in this step.", "The nine inputs": "The lines following Assembly.InCatalog supply the nine results that the general induction uses."}, "focus": "Nat.strong_induction_on"}, "graph": {"title": "Commuting involutions", "hint": "The vertices have order two. Two distinct vertices are joined when the products in the two orders coincide.", "sections": [["Definition", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Assembly/Defs.lean#L35-L36"], ["Disconnected case", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Assembly/Disconnected.lean#L65-L75"]], "notes": {"Disconnected case": "Two vertices with no path between them give separate components. Their separation lets the proof recognize the group."}, "gloss": [["orderOf t = 2", "Each vertex represents a group element of order two."], ["(s : G) * t = t * s", "Two different vertices are joined when their elements commute."]]}, "disconnected": {"title": "A disconnected graph", "hint": "The proof uses even order, which follows here from Feit–Thompson. The hypothesis hdisc says some vertices cannot be joined. The conclusion is that G is on the list.", "sections": [["Recognition", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Assembly/Disconnected.lean#L65-L75"], ["The induction step", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Assembly/Reduction.lean#L58-L79"]], "notes": {"The induction step": "The proof tests commutativity, connectivity of the involution graph and 2-rank. The named hypotheses supply the conclusions of the individual cases."}, "focus": "¬ (involutionGraph G).Preconnected"}, "cases": {"title": "Dividing the proof into cases", "hint": "For a finite simple group, the induction hypothesis and the nine named inputs suffice. Look for the tests hcomm, hpre and twoRank.", "sections": [["The induction step", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Assembly/Reduction.lean#L58-L79"], ["The inputs", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Statement.lean#L4923-L4936"], ["Rank cases", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Assembly/Reduction.lean#L50-L56"]], "notes": {"The inputs": "Axiom specializes the general classification argument to the predicate InCatalog and supplies nine results.", "Rank cases": "The three possibilities for evenRank are at most two, exactly three, and at least four."}}, "realization": {"title": "The catalogue theorem", "hint": "This result states a two-way characterization and gives the four realization clauses. The classification proposition alone asks for coverage.", "sections": [["Four constructions", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Milestones/CFSG_classification.lean#L4633-L4648"], ["Proof inputs", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Milestones/CFSG_classification.lean#L4626-L4630"], ["Coverage", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/Comparator/Solution.lean#L10-L13"]], "notes": {"Proof inputs": "The first result establishes coverage. The next four supply the conclusions for each class.", "Coverage": "This proof gives every finite simple group an entry on the list. Realizing the entries is a separate question."}}, "residues": {"title": "Seven positions", "hint": "Set n to 7 in this theorem. Fintype.card counts the elements of ZMod 7, represented by 0 to 6.", "sections": [["Source", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Data/ZMod/Defs.lean#L162-L165"], ["Residues", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Data/ZMod/Defs.lean#L138-L140"], ["Prime order", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Milestones/CAT_native_realization.lean#L34-L37"]], "focus": "Fintype.card (ZMod n) = n"}, "lagrange": {"title": "Lagrange’s theorem", "hint": "Read ∣ as “divides”. The cosets of s all have the same size as s. Counting the whole group by cosets gives this divisibility.", "sections": [["Source", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/Coset/Card.lean#L72-L73"], ["Counting cosets", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/Coset/Card.lean#L56-L58"], ["Prime order", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/SpecificGroups/Cyclic/Subgroup.lean#L88-L92"]], "focus": "Nat.card s ∣ Nat.card α"}, "generates": {"title": "One step reaches everything", "hint": "Take p = 7. A step g other than the identity generates every position. Lean writes repeated steps as powers. The symbol ⊤ means the whole group.", "sections": [["Source", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/SpecificGroups/Cyclic/Subgroup.lean#L115-L118"], ["Reach any point", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/SpecificGroups/Cyclic/Subgroup.lean#L108-L112"], ["Subgroups", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/SpecificGroups/Cyclic/Subgroup.lean#L88-L92"]], "focus": "Submonoid.powers g = ⊤"}, "primeonly": {"title": "Two possible subgroups", "hint": "With prime order the only divisors are one and the prime itself. The code uses Lagrange’s theorem and translates those two sizes into the two possible subgroups.", "sections": [["Source", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/SpecificGroups/Cyclic/Subgroup.lean#L88-L92"], ["Lagrange", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/Coset/Card.lean#L72-L73"], ["Cyclic case", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Milestones/CAT_native_realization.lean#L34-L37"]], "focus": "H = ⊥ ∨ H = ⊤"}, "normal": {"title": "A normal subgroup", "hint": "Take n in the subgroup H. For every group element g, conjugating n by g must keep the result inside H.", "sections": [["Source", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Algebra/Group/Subgroup/Defs.lean#L601-L603"], ["If all elements commute", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Algebra/Group/Subgroup/Defs.lean#L623-L624"]], "focus": "g * n * g⁻¹ ∈ H"}, "abeliannormal": {"title": "Commuting elements", "hint": "If every pair commutes, gng⁻¹ reduces to n. Lean uses this cancellation to show that any subgroup H is normal.", "sections": [["Source", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Algebra/Group/Subgroup/Defs.lean#L623-L624"], ["Normality", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Algebra/Group/Subgroup/Defs.lean#L601-L603"], ["Simple case", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/Subgroup/Simple.lean#L69-L70"]], "focus": "H.Normal"}, "commutes": {"title": "Do the moves commute?", "hint": "The proof first tests whether a * b = b * a for every pair. If that holds, hab settles the commutative case. Otherwise it gets two elements witnessing the failure.", "sections": [["Source", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Assembly/Reduction.lean#L63-L65"], ["Abelian case", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Assembly/InCatalog.lean#L12-L20"]], "focus": "a * b = b * a"}, "muliso": {"title": "Relabeling a group", "hint": "An isomorphism f is a bijection. Applying it after multiplication gives exactly the same result as multiplying the two images.", "sections": [["Source", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Algebra/Group/Equiv/Defs.lean#L223-L224"], ["Definition", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Algebra/Group/Equiv/Defs.lean#L71-L73"], ["Classification", "https://github.com/TauCetiProject/TauCeti/blob/d91980bdc255e6e50506be147ad9bcb88eb9fcc0/TauCeti/GroupTheory/SpecificGroups/CFSG/Classification.lean#L54-L56"]], "focus": "f (x * y) = f x * f y"}, "altdef": {"title": "Even permutations", "hint": "A permutation belongs to the alternating group exactly when its sign is +1. Every swap reverses the sign.", "sections": [["Source", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/SpecificGroups/Alternating.lean#L89-L90"], ["Definition", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/SpecificGroups/Alternating.lean#L72-L73"]], "focus": "sign f = 1"}, "altcount": {"title": "Why sixty?", "hint": "For at least two letters, half the permutations are even. On five letters this gives 5! ÷ 2 = 60.", "sections": [["Source", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/SpecificGroups/Alternating.lean#L136-L138"], ["Half of all permutations", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/SpecificGroups/Alternating.lean#L128-L130"]], "focus": "(card α).factorial / 2"}, "altsimple": {"title": "The bound of five", "hint": "Here is the theorem Axiom calls. The first field proves nontriviality. The second shows that the only normal subgroups are the two extremes.", "sections": [["Source", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/SpecificGroups/Alternating/Simple.lean#L200-L206"], ["Axiom’s use", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Milestones/CAT_native_realization.lean#L39-L41"]], "focus": "5 ≤ Nat.card α"}, "ordinal": {"title": "Undoing a move", "hint": "Set the prime p to 2. The equivalence says exactly that the square is the identity while the element itself is not.", "sections": [["Source", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/OrderOfElement.lean#L513-L518"], ["Existence", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Assembly/Reduction.lean#L74-L76"]], "focus": "x ^ p = 1 ∧ x ≠ 1"}, "central": {"title": "The centralizer of one element", "hint": "Lean calls the element g and the candidate k. Membership is equivalent to the products kg and gk being equal.", "sections": [["Source", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/Subgroup/Centralizer.lean#L53-L56"], ["Any set", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/Subgroup/Centralizer.lean#L36-L37"]], "focus": "Commute k g"}, "center": {"title": "When everything commutes with t", "hint": "Take s to be the singleton containing t. The centralizer is the whole group exactly when t belongs to the center.", "sections": [["Source", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/Subgroup/Centralizer.lean#L80-L81"]], "focus": "s ⊆ center G"}, "classsize": {"title": "The size of a conjugacy class", "hint": "The index of the centralizer counts distinct conjugates. For the illustrated double swap the index is 60 ÷ 4 = 15. The calculation of four is on the page.", "sections": [["Source", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/Index.lean#L962-L965"], ["Index formula", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/Index.lean#L360-L361"], ["Orbit and stabilizer", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/GroupAction/Quotient.lean#L184-L187"]], "focus": "(Subgroup.centralizer {g}).index = (conjugatesOf g).ncard"}, "conjugacy": {"title": "Conjugacy classes", "hint": "The orbit of g under conjugation consists precisely of its conjugates. The stabilizer is its centralizer.", "sections": [["Source", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/GroupAction/ConjAct.lean#L212-L220"], ["Counting the class", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/GroupAction/Quotient.lean#L414-L422"]]}, "local": {"title": "A local subgroup", "hint": "Membership in the normalizer means conjugation preserves subgroup membership in both directions. Axiom uses this definition for a nontrivial subgroup of order a power of two.", "sections": [["Source", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Algebra/Group/Subgroup/Defs.lean#L684-L685"], ["2-local case", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Open/LocalVocabulary.lean#L20-L21"]], "focus": "g * h * g⁻¹ ∈ H"}, "index": {"title": "Counting cosets", "hint": "The index of H in G is the number of cosets. Multiplying it by the order of H recovers the order of G.", "sections": [["Source", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/Index.lean#L55-L56"], ["Product formula", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/Index.lean#L360-L361"]], "focus": "Nat.card (G ⧸ H)"}, "stabilizer": {"title": "Fixing a point", "hint": "When the action is transitive, the orbit is the entire set X. The subgroup fixing x therefore has index equal to the number of points.", "sections": [["Source", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/Index.lean#L949-L956"], ["Orbit and stabilizer", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/GroupAction/Quotient.lean#L184-L187"]], "focus": "(stabilizer G x).index = Nat.card X"}, "linear": {"title": "Lines and addition", "hint": "The field is 𝔽₂ in this picture. The condition map_add says why the image of the third point remains the sum of the other two.", "sections": [["Source", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Algebra/Module/LinearMap/Defs.lean#L69-L74"]], "focus": "f (x + y) = f x + f y"}, "tags": {"title": "Classical groups", "hint": "The six tags correspond to the linear, unitary, symplectic and three orthogonal series. The next definitions describe the exceptional constructions.", "sections": [["Source", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Blueprint/Catalog.lean#L14-L21"], ["Lie models", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Blueprint/Catalog.lean#L137-L141"]]}, "two_rank": {"title": "How many independent involutions?", "hint": "At p = 2 the relevant subgroup is commutative and every element squares to the identity. Its size is 2 to the power k. The largest possible k is the 2-rank.", "sections": [["Source", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Open/LocalVocabulary.lean#L12-L18"]]}, "evenrank": {"title": "Even rank", "hint": "The proof looks inside 2-local subgroups H, takes ranks at odd primes p and uses the largest rank it finds.", "sections": [["Source", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Open/LocalVocabulary.lean#L36-L37"], ["2-local subgroups", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Open/LocalVocabulary.lean#L20-L21"], ["Case split", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Assembly/Reduction.lean#L50-L56"]]}, "chartwo": {"title": "Characteristic 2-type", "hint": "For each 2-local subgroup H, the elements of H centralizing its largest normal 2-subgroup must lie in that 2-subgroup.", "sections": [["Source", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Open/LocalVocabulary.lean#L32-L34"], ["2-local subgroups", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Open/LocalVocabulary.lean#L20-L21"]]}, "smaller": {"title": "Simple quotients", "hint": "KProperNonab asks for catalogue membership of each noncommutative simple quotient of a proper subgroup K. This is where the induction on size enters.", "sections": [["Source", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Foundations/KCore.lean#L35-L38"], ["Size argument", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Assembly/Reduction.lean#L91-L98"]]}, "mgen": {"title": "The two generators", "hint": "Lean labels the points 0 through 10. Subtract one from every label in the illustration to read the same two permutations here. Their closure is M₁₁.", "sections": [["Source", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Sporadic/Mathieu/M11.lean#L13-L18"], ["Definition", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Blueprint/NativeSporadic.lean#L29-L31"]], "focus": "Subgroup.closure {m11gA, m11gB}"}, "msimple": {"title": "Simplicity of M₁₁", "hint": "This is Axiom’s proof from the permutation data. The class-size calculation in the browser gives a separate argument for this example.", "sections": [["Source", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Sporadic/Mathieu/M11.lean#L41-L47"], ["Permutation data", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Sporadic/Mathieu/M11.lean#L34-L39"]], "focus": "IsSimpleGroup NativeSporadic.M11"}, "mathieus": {"title": "Five Mathieu groups", "hint": "Each of the five names calls a separate simplicity theorem. For M₁₁ the group is generated by two permutations on eleven letters.", "sections": [["Source", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Milestones/CAT_native_realization.lean#L55-L59"], ["M₁₁", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Sporadic/Mathieu/M11.lean#L41-L47"]]}, "monster": {"title": "Existence of the Monster", "hint": "The theorem gives a finite simple group of the specified Monster order and describes its two classes of involutions. The source treats the existence problem through recognition.", "sections": [["Source", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Milestones/CL_LIT_Monster_existence_Griess_Conway.lean#L16-L22"], ["Existence theorem", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Milestones/CL_LIT_Monster_existence_Griess_Conway.lean#L44-L47"]], "focus": "Nat.card G = monsterOrder"}, "jordan": {"title": "The Jordan–Hölder theorem", "hint": "This is the abstract theorem for a Jordan–Hölder lattice. For subgroup series, matching successive intervals means matching the quotient groups up to isomorphism. The excerpt shows the opening of the induction.", "sections": [["Source", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Order/JordanHolder.lean#L455-L459"], ["Matching factors", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Order/JordanHolder.lean#L266-L269"]], "focus": "Equivalent s₁ s₂"}, "hallnecessity": {"title": "The necessary condition", "hint": "Hall and Paige proved this direction first. A complete mapping implies the condition on Sylow 2-subgroups. The equivalence also includes the converse.", "sections": [["Source", "https://github.com/AxiomMath/CFSG-applications/blob/15cab20add0a9f7ebe69fa8907e8b8f20267049f/unconditional/CFSGOutsideClean/HallPaige.lean#L60-L61"], ["Both directions", "https://github.com/AxiomMath/CFSG-applications/blob/15cab20add0a9f7ebe69fa8907e8b8f20267049f/unconditional/CFSGOutsideClean/HallPaige.lean#L69-L71"]]}, "cage": {"title": "The geometry of the cage", "hint": "The graph on 126 vertices is connected and bipartite. Every vertex has degree three, and every cycle has length at least twelve.", "sections": [["Source", "https://github.com/AxiomMath/CFSG-applications/blob/15cab20add0a9f7ebe69fa8907e8b8f20267049f/unconditional/CFSGOutsideClean/VanDamHaemersGD12.lean#L22-L24"], ["Recognition", "https://github.com/AxiomMath/CFSG-applications/blob/15cab20add0a9f7ebe69fa8907e8b8f20267049f/unconditional/CFSGOutsideClean/VanDamHaemersGD12.lean#L27-L31"]]}, "evenorder": {"title": "Why the order is even", "hint": "Suppose the order were odd. Feit–Thompson would give solvability, hence commutativity for a simple group. This contradicts the choice of the group.", "sections": [["Source", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Assembly/Reduction.lean#L65-L68"], ["Odd order", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Milestones/OO_odd_order_solvable.lean#L11-L13"]], "focus": "Even (Nat.card G)"}, "lowrank": {"title": "Low 2-rank", "hint": "The proof constructs catalogue entries from a list of possible isomorphism types. The alternating and sporadic branches occur in the same argument.", "sections": [["Low rank", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Assembly/LowTwoRank.lean#L51-L68"]]}};
const extracts={"https://github.com/TauCetiProject/TauCeti/blob/d91980bdc255e6e50506be147ad9bcb88eb9fcc0/TauCeti/GroupTheory/SpecificGroups/CFSG/Classification.lean#L54-L56": "def ClassificationStatement : Prop :=\n  ∀ (G : Type u) [Group G] [Finite G] [IsSimpleGroup G],\n    ∃ i : CFSGIndex, Nonempty (G ≃* i.Group)", "https://github.com/TauCetiProject/TauCeti/blob/d91980bdc255e6e50506be147ad9bcb88eb9fcc0/TauCeti/GroupTheory/SpecificGroups/CFSG/Classification.lean#L41-L45": "abbrev CFSGIndex.Group : CFSGIndex → Type\n  | .cyclic p _ => Multiplicative (ZMod p)\n  | .alternating degree _ => alternatingGroup (Fin degree)\n  | .lie index => index.Group\n  | .sporadic name => name.Group", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Statement.lean#L4923-L4936": "theorem classification_finite_simple_groups\n    (G : Type) [Group G] [Finite G] [IsSimpleGroup G] :\n    ∃ i : TauCeti.CFSGIndex, Nonempty (G ≃* i.Group) :=\n  Assembly.classification Assembly.InCatalog\n    (fun _ _ _ h => CFSG.FeitThompson.isSolvable_of_odd_natCard _ h)\n    Assembly.abelian_simple\n    Assembly.disconnected_involution_graph\n    Assembly.low_two_rank\n    Assembly.component_dichotomy\n    Assembly.component_type\n    Assembly.quasithin\n    Assembly.rank_three_even\n    Assembly.large_even\n    G", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/Subgroup/Simple.lean#L37-L39": "class IsSimpleGroup : Prop extends Nontrivial G where\n  /-- Any normal subgroup is either `⊥` or `⊤` -/\n  eq_bot_or_eq_top_of_normal : ∀ (H : Subgroup G) [H.Normal], H = ⊥ ∨ H = ⊤", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Assembly/Reduction.lean#L74-L76": "  have : Nonempty {t : G // orderOf t = 2} := by\n    obtain ⟨t, ht⟩ := exists_prime_orderOf_dvd_card' 2 (even_iff_two_dvd.mp heven)\n    exact ⟨⟨t, ht⟩⟩", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Assembly/Reduction.lean#L65-L68": "  have hnonab : ∃ a b : G, a * b ≠ b * a := by push Not at hcomm; exact hcomm\n  have heven : Even (Nat.card G) := by\n    by_contra h\n    exact hcomm (IsSimpleGroup.comm_iff_isSolvable.2 (hodd G (Nat.not_even_iff_odd.mp h)))", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Assembly/Reduction.lean#L58-L79": "theorem kProper_classification (hodd : OddOrderStatement) (hab : AbelianStatement C)\n    (hdisc : DisconnectedStatement C) (hlow : LowTwoRankStatement C) (hdich : DichotomyStatement)\n    (hcomp : ComponentStatement C) (hqt : QuasithinStatement C) (hr3 : RankThreeStatement C)\n    (hle : LargeEvenStatement C) (G : Type) [Group G] [Finite G] [IsSimpleGroup G]\n    (hK : KProper C G) : C G := by\n  by_cases hcomm : ∀ a b : G, a * b = b * a\n  · exact hab G hcomm\n  have hnonab : ∃ a b : G, a * b ≠ b * a := by push Not at hcomm; exact hcomm\n  have heven : Even (Nat.card G) := by\n    by_contra h\n    exact hcomm (IsSimpleGroup.comm_iff_isSolvable.2 (hodd G (Nat.not_even_iff_odd.mp h)))\n  by_cases hpre : (involutionGraph G).Preconnected\n  swap\n  · exact hdisc G hnonab heven hpre\n  rcases le_or_gt (twoRank G) 2 with hr | hr\n  · exact hlow G hnonab heven hr\n  have : Nonempty {t : G // orderOf t = 2} := by\n    obtain ⟨t, ht⟩ := exists_prime_orderOf_dvd_card' 2 (even_iff_two_dvd.mp heven)\n    exact ⟨⟨t, ht⟩⟩\n  rcases hdich G hnonab hr ⟨hpre⟩ with hc | hc\n  · exact hcomp G hnonab hK hr hc\n  · exact charTwo_classification C hqt hr3 hle G hnonab hK hc", "https://github.com/AxiomMath/CFSG-applications/blob/15cab20add0a9f7ebe69fa8907e8b8f20267049f/unconditional/CFSGOutsideClean/GaloisMinimalDegree.lean#L16-L22": "theorem CFSGOutsideClean.GaloisMinimalDegree.galois_iff_primePower {F : Type} [Field F] [Finite F] {p f : ℕ}\n    [Fact p.Prime] (hF : Nat.card F = p ^ f) :\n    (∃ H : Subgroup (Matrix.ProjectiveSpecialLinearGroup (Fin 2) F),\n        H ≠ ⊤ ∧ H.index \u003c Nat.card F + 1) ↔\n      Nat.card F = 2 ∨ Nat.card F = 3 ∨ Nat.card F = 5 ∨ Nat.card F = 7 ∨\n        Nat.card F = 9 ∨ Nat.card F = 11 :=\n  CFSGOutside.GaloisMinimalDegree.galois_iff_primePower hF", "https://github.com/AxiomMath/CFSG-applications/blob/15cab20add0a9f7ebe69fa8907e8b8f20267049f/unconditional/CFSGOutsideClean/GaloisMinimalDegree.lean#L28-L32": "theorem CFSGOutsideClean.GaloisMinimalDegree.galois_exact_index {F : Type} [Field F] [Finite F] {p : ℕ}\n    [Fact p.Prime] (hF : Nat.card F = p) (hp : p = 5 ∨ p = 7 ∨ p = 11) :\n    (∃ H : Subgroup (Matrix.ProjectiveSpecialLinearGroup (Fin 2) F), H ≠ ⊤ ∧ H.index = p) ∧\n      ∀ H : Subgroup (Matrix.ProjectiveSpecialLinearGroup (Fin 2) F), H ≠ ⊤ → p ≤ H.index :=\n  CFSGOutside.GaloisMinimalDegree.galois_exact_index hF hp", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Milestones/CAT_native_realization.lean#L34-L37": "theorem cat_native_realization_cyclic (p : ℕ) [Fact p.Prime] :\n    Finite (Multiplicative (ZMod p)) ∧ IsSimpleGroup (Multiplicative (ZMod p)) :=\n  ⟨inferInstance, isSimpleGroup_of_prime_card (by\n    rw [Nat.card_congr Multiplicative.toAdd, Nat.card_zmod])⟩", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Milestones/CAT_native_realization.lean#L89-L94": "theorem cat_native_realization_cyclic' (p : ℕ) (hp : p.Prime) :\n    Finite (Multiplicative (ZMod p)) ∧ Nontrivial (Multiplicative (ZMod p)) ∧\n      IsSimpleGroup (Multiplicative (ZMod p)) := by\n  have : Fact p.Prime := ⟨hp⟩\n  have h := (cat_native_realization_cyclic p).2\n  exact ⟨(cat_native_realization_cyclic p).1, h.toNontrivial, h⟩", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Milestones/CFSG_classification.lean#L4633-L4648": "theorem cfsg_classification_native_and_realization :\n    (∀ (G : Type) [Group G],\n      Blueprint.NativeCatalog G ↔ Finite G ∧ Nontrivial G ∧ IsSimpleGroup G) ∧\n    (∀ p : ℕ, p.Prime →\n      Finite (Multiplicative (ZMod p)) ∧ Nontrivial (Multiplicative (ZMod p)) ∧\n        IsSimpleGroup (Multiplicative (ZMod p))) ∧\n    (∀ n : ℕ, 5 ≤ n →\n      Finite (alternatingGroup (Fin n)) ∧ Nontrivial (alternatingGroup (Fin n)) ∧\n        IsSimpleGroup (alternatingGroup (Fin n))) ∧\n    (∀ (t : Assembly.LowTwoRank.StatedLieTag) (n p f : ℕ),\n      Assembly.LowTwoRank.StatedLieAdmissible t n p f →\n      ∃ (H : Type) (_ : Group H), Finite H ∧ Nontrivial H ∧ IsSimpleGroup H ∧\n        Blueprint.LieModel H t n p f) ∧\n    (∀ s : TauCeti.SporadicName, Finite (nativeCarrier s) ∧ Nontrivial (nativeCarrier s) ∧\n      IsSimpleGroup (nativeCarrier s)) :=\n  cfsg_classification_native_and_realization_of_certificates", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Milestones/CAT_native_realization.lean#L39-L41": "theorem cat_native_realization_alternating (n : ℕ) (hn : 5 ≤ n) :\n    Finite (alternatingGroup (Fin n)) ∧ IsSimpleGroup (alternatingGroup (Fin n)) := by\n  exact ⟨inferInstance, alternatingGroup.isSimpleGroup (by simpa using hn)⟩", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Milestones/CAT_native_realization.lean#L96-L101": "theorem cat_native_realization_alternating' (n : ℕ) (hn : 5 ≤ n) :\n    Finite (alternatingGroup (Fin n)) ∧ Nontrivial (alternatingGroup (Fin n)) ∧\n      IsSimpleGroup (alternatingGroup (Fin n)) := by\n  have h := (cat_native_realization_alternating n hn).2\n  exact ⟨(cat_native_realization_alternating n hn).1, h.toNontrivial, h⟩", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Milestones/CAT_native_realization.lean#L43-L48": "theorem cat_native_realization_lie\n    (t : CFSG.Assembly.LowTwoRank.StatedLieTag) (n p f : ℕ)\n    (h : CFSG.Assembly.LowTwoRank.StatedLieAdmissible t n p f) :\n    ∃ (G : Type) (_ : Group G), Finite G ∧ Nontrivial G ∧ IsSimpleGroup G ∧\n      CFSG.Blueprint.LieModel G t n p f :=\n  CFSG.LieType.Catalog.exists_lieModel_finite_simple t n p f h", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/LieType/Catalog/Realization.lean#L23-L30": "theorem exists_lieModel_finite_simple\n    (t : StatedLieTag) (n p f : ℕ)\n    (hadm : StatedLieAdmissible t n p f) :\n    ∃ (G : Type) (_ : Group G), Finite G ∧ Nontrivial G ∧ IsSimpleGroup G ∧\n      LieModel G t n p f := by\n  obtain ⟨G, _, h⟩ := cat_lie_parameter_existence t n p f hadm\n  obtain ⟨h1, h2, h3⟩ := lieModel_finite_simple G t n p f h\n  exact ⟨G, inferInstance, h1, h2, h3, h⟩", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/LieType/Catalog/Realization.lean#L12-L21": "\ntheorem lieModel_finite_simple\n    (G : Type) [Group G] (t : StatedLieTag) (n p f : ℕ)\n    (h : LieModel G t n p f) : Finite G ∧ Nontrivial G ∧ IsSimpleGroup G := by\n  rcases h with ⟨-, h⟩ | ⟨-, ht, h⟩ | ⟨-, ht, h⟩ | ⟨-, -, h⟩\n  · exact CFSG.LieType.Simplicity.fam_classical_converse G\n      ((Milestones.fam_classical_model_membership_alltags G).2 ⟨t, n, p, f, h⟩)\n  · exact CFSG.LieType.Simplicity.fam_exceptional_converse G (.inl ⟨t, p, f, ht, h⟩)\n  · exact CFSG.LieType.Simplicity.fam_exceptional_converse G (.inr (.inl ⟨t, p, f, ht, h⟩))\n  · exact CFSG.LieType.Simplicity.fam_exceptional_converse G (.inr (.inr ⟨p, f, h⟩))", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Milestones/CAT_native_realization.lean#L102-L110": "open CFSG.Blueprint.NativeSporadic in\ntheorem cat_native_realization_sporadic\n    (s : TauCeti.SporadicName) :\n    Finite (nativeCarrier s) ∧ Nontrivial (nativeCarrier s) ∧ IsSimpleGroup (nativeCarrier s) := by\n  by_cases hs : s = .B\n  · subst hs\n    exact ⟨inferInstanceAs (Finite Blueprint.NativeSporadic.B),\n      Sporadic.B.fam_b_simplicity.toNontrivial, Sporadic.B.fam_b_simplicity⟩\n  · exact native_carrier_finite_simple_of_ne_B s hs", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Sporadic/Mathieu/M11.lean#L41-L47": "theorem fam_m11_simplicity :\n    Finite NativeSporadic.M11 ∧ Nontrivial NativeSporadic.M11 ∧\n    IsSimpleGroup NativeSporadic.M11 := by\n  have h : IsSimpleGroup NativeSporadic.M11 :=\n    isSimpleGroup_of_check m11_hyp (by decide) (by norm_num) (by norm_num [m11Data])\n      (by norm_num [m11Data]) (by norm_num [m11Data]) (by decide) (by decide)\n  exact ⟨inferInstance, h.toNontrivial, h⟩", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Milestones/CAT_native_realization.lean#L51-L87": "theorem native_carrier_finite_simple_of_ne_B\n    (s : TauCeti.SporadicName) (hs : s ≠ .B) :\n    Finite (nativeCarrier s) ∧ Nontrivial (nativeCarrier s) ∧ IsSimpleGroup (nativeCarrier s) :=\n  match s, hs with\n  | .M11, _ => Sporadic.Mathieu.fam_m11_simplicity\n  | .M12, _ => Sporadic.Mathieu.fam_m12_simplicity\n  | .M22, _ => Sporadic.Mathieu.fam_m22_simplicity\n  | .M23, _ => Sporadic.Mathieu.fam_m23_simplicity\n  | .M24, _ => Sporadic.Mathieu.fam_m24_simplicity\n  | .J1, _ => Sporadic.J1.fam_j1_simplicity\n  | .J2, _ => Sporadic.J2.fam_j2_simplicity\n  | .J3, _ => Sporadic.J3.fam_j3_simplicity\n  | .J4, _ => Sporadic.J4.fam_j4_simplicity\n  | .HS, _ => Sporadic.HS.fam_hs_simplicity\n  | .McL, _ => Sporadic.McL.fam_mcl_simplicity\n  | .He, _ => Sporadic.He.fam_he_simplicity\n  | .Ru, _ => Sporadic.Ru.fam_ru_simplicity\n  | .Suz, _ => Sporadic.Suz.fam_suz_simplicity\n  | .ONan, _ => Sporadic.ON.fam_on_simplicity\n  | .Co1, _ => Sporadic.Co1.fam_co1_simplicity\n  | .Co2, _ => Sporadic.Co2.fam_co2_simplicity\n  | .Co3, _ => Sporadic.Co3.fam_co3_simplicity\n  | .Fi22, _ => ⟨inferInstanceAs (Finite Blueprint.NativeSporadic.Fi22),\n      Sporadic.Fi22.isSimpleGroup_Fi22.toNontrivial, Sporadic.Fi22.isSimpleGroup_Fi22⟩\n  | .Fi23, _ => ⟨inferInstanceAs (Finite Blueprint.NativeSporadic.Fi23),\n      Sporadic.Fi23.isSimpleGroup_Fi23.toNontrivial, Sporadic.Fi23.isSimpleGroup_Fi23⟩\n  | .Fi24Prime, _ => ⟨inferInstanceAs (Finite Blueprint.NativeSporadic.Fi24prime),\n      Sporadic.Fi24.isSimpleGroup_Fi24prime.toNontrivial, Sporadic.Fi24.isSimpleGroup_Fi24prime⟩\n  | .HN, _ => Sporadic.HN.fam_hn_simplicity\n  | .Ly, _ => Sporadic.Ly.fam_ly_simplicity\n  | .Th, _ => ⟨inferInstanceAs (Finite Blueprint.NativeSporadic.Th),\n      fam_th_simplicity.toNontrivial, fam_th_simplicity⟩\n  | .B, hs => absurd rfl hs\n  | .M, _ =>\n      ⟨Monster.Generated.generated_rational_group_finite_simple.2.2,\n        Monster.Generated.generated_rational_group_finite_simple.1,\n        Monster.Generated.generated_rational_group_finite_simple.2.1⟩", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Sporadic/Mathieu/M11.lean#L34-L39": "theorem m11_hyp : Hyp NativeSporadic.M11 m11Data m11a m11b :=\n  ⟨by norm_num, closure_pair_eq_top m11_eq _ _, rep_m11a, rep_m11b, m11_check⟩\n\ntheorem card_M11 : Nat.card NativeSporadic.M11 = 7920 := by\n  rw [card_eq m11_hyp]\n  rfl", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Sporadic/Mathieu/M11.lean#L13-L18": "abbrev m11gA : Equiv.Perm (Fin 11) :=\n  List.formPerm [1, 9] * List.formPerm [3, 10] * List.formPerm [4, 6] * List.formPerm [7, 8]\n\nabbrev m11gB : Equiv.Perm (Fin 11) := List.formPerm [0, 3, 2, 7] * List.formPerm [1, 4, 5, 8]\n\ntheorem m11_eq : NativeSporadic.M11 = Subgroup.closure {m11gA, m11gB} := rfl", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Milestones/OO_odd_order_solvable.lean#L11-L13": "theorem _root_.CFSG.Milestones.odd_order_solvable {G : Type*} [Group G] [Finite G]\n    (_h : Odd (Nat.card G)) : Group.IsSolvable G :=\n  CFSG.FeitThompson.isSolvable_of_odd_natCard _ _h", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/FeitThompson/OddOrderTheorem.lean#L14-L16": "theorem isSolvable_of_odd_natCard (G : Type*) [Group G] [Finite G] (hG : Odd (Nat.card G)) :\n    Group.IsSolvable G :=\n  Results.FT_odd_order_solvable G hG", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Milestones/CLS_QTKE_classification.lean#L1874-L1879": "theorem cls_qtke_classification\n    (G : Type) [Group G] [Finite G] [IsSimpleGroup G]\n    (hnonab : ∃ a b : G, a * b ≠ b * a) (hK : KProper Blueprint.Catalog G)\n    (hchar : IsCharTwoType G) (he : evenRank G ≤ 2) : Blueprint.Catalog G :=\n  cls_qtke_classification_even_characteristic G hnonab\n    (Assembly.Quasithin.QTKEOver.of_isCharTwoType hK hchar he)", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Assembly/Reduction.lean#L50-L56": "theorem charTwo_classification (hqt : QuasithinStatement C) (hr3 : RankThreeStatement C)\n    (hle : LargeEvenStatement C) (G : Type) [Group G] [Finite G] [IsSimpleGroup G]\n    (hnonab : ∃ a b : G, a * b ≠ b * a) (hK : KProper C G) (hchar : IsCharTwoType G) : C G := by\n  rcases (show evenRank G ≤ 2 ∨ evenRank G = 3 ∨ 4 ≤ evenRank G by omega) with h | h | h\n  · exact hqt G hnonab hK hchar h\n  · exact hr3 G hnonab hK hchar h\n  · exact hle G hnonab hK hchar h", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Milestones/CTU_KProper_simple_unbalanced_recognition.lean#L2458-L2467": "theorem _root_.CFSG.Milestones.ctu_kproper_simple_unbalanced_recognition\n    (G : Type) [Group G] [Finite G] [IsSimpleGroup G]\n    (hnonab : ∃ a b : G, a * b ≠ b * a)\n    (hK : CFSG.Assembly.KProper CFSG.Blueprint.Catalog G)\n    (z : G) (hz : orderOf z = 2)\n    (hunbal : CFSG.oddCore (Subgroup.centralizer ({z} : Set G)) ≠ ⊥) :\n    CFSG.Blueprint.OddLieType G ∨\n      ∃ n : ℕ, 7 ≤ n ∧ n % 4 = 3 ∧ Nonempty (G ≃* alternatingGroup (Fin n)) := by\n  exact ComponentClassification.CTUSimple.ctu_kproper_simple_unbalanced_recognition_of_inputs\n    CFSG.Milestones.ctu_relativeU_catalog G hnonab hK z hz hunbal", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Milestones/CTU_KProper_simple_unbalanced_recognition.lean#L2469-L2480": "theorem _root_.CFSG.Milestones.ctu_kproper_simple_unbalanced_recognition_models\n    (G : Type) [Group G] [Finite G] [IsSimpleGroup G]\n    (hnonab : ∃ a b : G, a * b ≠ b * a)\n    (hK : CFSG.Assembly.KProper CFSG.Blueprint.Catalog G)\n    (z : G) (hz : orderOf z = 2)\n    (hunbal : CFSG.oddCore (Subgroup.centralizer ({z} : Set G)) ≠ ⊥) :\n    (CFSG.Blueprint.OddLieType G ∨\n      ∃ n : ℕ, 7 ≤ n ∧ n % 4 = 3 ∧ Nonempty (G ≃* alternatingGroup (Fin n))) ∧\n      CFSG.Blueprint.Catalog G := by\n  exact\n    ComponentClassification.CTUSimple.ctu_kproper_simple_unbalanced_recognition_models_of_inputs\n      CFSG.Milestones.ctu_relativeU_catalog G hnonab hK z hz hunbal", "https://github.com/AxiomMath/CFSG-applications/blob/15cab20add0a9f7ebe69fa8907e8b8f20267049f/unconditional/CFSGOutsideClean/HallPaige.lean#L69-L71": "theorem hall_paige (G : Type u) [Group G] [Finite G] :\n    HasCompleteMapping G ↔ IsGood G :=\n  CFSGOutside.HallPaige.hall_paige CFSGComparator.classification.{0} G", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/Comparator/Solution.lean#L10-L13": "theorem CFSGComparator.classification : TauCeti.ClassificationStatement.{u} :=\n  TauCeti.ClassificationStatement.of_universe \u003c|\n    TauCeti.classificationStatement_iff.2 fun G _ _ _ =>\n      CFSG.Certified.classification_finite_simple_groups G", "https://github.com/AxiomMath/CFSG-applications/blob/15cab20add0a9f7ebe69fa8907e8b8f20267049f/unconditional/CFSGOutsideClean/VanDamHaemersGD12.lean#L55-L58": "theorem cage_determined_by_spectrum {W : Type} [Fintype W] [DecidableEq W] (G : SimpleGraph W)\n    [DecidableRel G.Adj] (hcospec : (G.adjMatrix ℝ).charpoly = (cage.adjMatrix ℝ).charpoly) :\n    Nonempty (G ≃g cage) :=\n  CFSGOutside.VanDamHaemersGD12.cage_determined_by_spectrum G hcospec", "https://github.com/AxiomMath/CFSG-applications/blob/15cab20add0a9f7ebe69fa8907e8b8f20267049f/unconditional/CFSGOutsideClean/VanDamHaemersGD12.lean#L27-L32": "theorem iso_cage_of_moore {V : Type} [Fintype V] [DecidableEq V] (T : SimpleGraph V) [DecidableRel T.Adj]\n    (hcard : Fintype.card V = 126) (hconn : T.Connected) (hdeg : ∀ v, T.degree v = 3)\n    (col : T.Coloring Bool) (hcyc : ∀ (v : V) (c : T.Walk v v), c.IsCycle → 12 ≤ c.length) :\n    Nonempty (T ≃g cage) :=\n  CFSGOutside.VanDamHaemersGD12.iso_cage_of_moore T hcard hconn hdeg col hcyc", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Assembly/InCatalog.lean#L10-L20": "@[expose] def InCatalog : GroupProp := fun G _ => ∃ i : TauCeti.CFSGIndex, Nonempty (G ≃* i.Group)\n\ntheorem abelian_simple (G : Type) [Group G] [Finite G] [IsSimpleGroup G]\n    (hcomm : ∀ a b : G, a * b = b * a) : InCatalog G := by\n  let _ : CommGroup G := { ‹Group G› with mul_comm := hcomm }\n  have hp : (Nat.card G).Prime := IsSimpleGroup.prime_card\n  have : Fact (Nat.card G).Prime := ⟨hp⟩\n  refine ⟨.cyclic _ hp, ⟨mulEquivOfPrimeCardEq rfl ?_⟩⟩\n  have : NeZero (Nat.card G) := ⟨hp.ne_zero⟩\n  change Nat.card (Multiplicative (ZMod (Nat.card G))) = Nat.card G\n  rw [Nat.card_congr Multiplicative.toAdd, Nat.card_zmod]", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Assembly/Reduction.lean#L85-L90": "  suffices h : ∀ n, ∀ (G : Type) [Group G] [Finite G] [IsSimpleGroup G], Nat.card G = n → C G from\n    h _ G rfl\n  intro n\n  induction n using Nat.strong_induction_on with\n  | _ n ih =>\n    intro G _ _ _ hn", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Assembly/Reduction.lean#L81-L98": "theorem classification (hodd : OddOrderStatement) (hab : AbelianStatement C)\n    (hdisc : DisconnectedStatement C) (hlow : LowTwoRankStatement C) (hdich : DichotomyStatement)\n    (hcomp : ComponentStatement C) (hqt : QuasithinStatement C) (hr3 : RankThreeStatement C)\n    (hle : LargeEvenStatement C) (G : Type) [Group G] [Finite G] [IsSimpleGroup G] : C G := by\n  suffices h : ∀ n, ∀ (G : Type) [Group G] [Finite G] [IsSimpleGroup G], Nat.card G = n → C G from\n    h _ G rfl\n  intro n\n  induction n using Nat.strong_induction_on with\n  | _ n ih =>\n    intro G _ _ _ hn\n    refine kProper_classification C hodd hab hdisc hlow hdich hcomp hqt hr3 hle G ?_\n    intro K L hKtop _ _ hsimp _\n    have hlt : Nat.card (K ⧸ L.subgroupOf K) \u003c n := by\n      calc Nat.card (K ⧸ L.subgroupOf K)\n          ≤ Nat.card K := Nat.le_of_dvd Nat.card_pos (Subgroup.card_quotient_dvd_card _)\n        _ \u003c Nat.card (⊤ : Subgroup G) := Subgroup.card_lt_of_lt (lt_top_iff_ne_top.2 hKtop)\n        _ = n := by rw [Subgroup.card_top, hn]\n    exact ih _ hlt (K ⧸ L.subgroupOf K) rfl", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Assembly/Defs.lean#L35-L36": "@[expose] def involutionGraph (G : Type*) [Group G] : SimpleGraph {t : G // orderOf t = 2} :=\n  SimpleGraph.fromRel fun s t => (s : G) * t = t * s", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Assembly/Disconnected.lean#L65-L75": "theorem disconnected_involution_graph (G : Type) [Group G] [Finite G] [IsSimpleGroup G]\n    (hnonab : ∃ a b : G, a * b ≠ b * a) (heven : Even (Nat.card G))\n    (hdisc : ¬ (involutionGraph G).Preconnected) : InCatalog G := by\n  obtain ⟨u, v, huv⟩ : ∃ u v, ¬ (involutionGraph G).Reachable u v := by\n    simpa [SimpleGraph.Preconnected] using hdisc\n  have hne : (involutionGraph G).connectedComponentMk u ≠\n      (involutionGraph G).connectedComponentMk v := by\n    rwa [Ne, SimpleGraph.ConnectedComponent.eq]\n  exact simple_strongly_embedded G hnonab\n    ⟨_, component_stabilizer_strongly_embedded G heven ⟨_, _, hne⟩\n      ((involutionGraph G).connectedComponentMk u)⟩", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Milestones/CFSG_classification.lean#L4626-L4630": "    cfsg_exhaustiveness\n    CFSG.Yardstones.M3ea6b5821535.cat_native_converse\n    CFSG.Yardstones.M3ea6b5821535.cat_simple_catalog_native_transport\n    ⟨cat_native_realization_cyclic', cat_native_realization_alternating',\n      cat_native_realization_lie, cat_native_realization_sporadic⟩", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Data/ZMod/Defs.lean#L162-L165": "theorem card (n : ℕ) [Fintype (ZMod n)] : Fintype.card (ZMod n) = n := by\n  cases n with\n  | zero => exact (not_finite (ZMod 0)).elim\n  | succ n => convert! Fintype.card_fin (n + 1) using 2", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Data/ZMod/Defs.lean#L138-L140": "def ZMod : ℕ → Type\n  | 0 => ℤ\n  | n + 1 => Fin (n + 1)", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/Coset/Card.lean#L72-L73": "theorem card_subgroup_dvd_card (s : Subgroup α) : Nat.card s ∣ Nat.card α := by\n  simp [card_eq_card_quotient_mul_card_subgroup s, @dvd_mul_left ℕ]", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/Coset/Card.lean#L56-L58": "theorem card_eq_card_quotient_mul_card_subgroup (s : Subgroup α) :\n    Nat.card α = Nat.card (α ⧸ s) * Nat.card s := by\n  rw [← Nat.card_prod]; exact Nat.card_congr Subgroup.groupEquivQuotientProdSubgroup", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/SpecificGroups/Cyclic/Subgroup.lean#L88-L92": "theorem Subgroup.eq_bot_or_eq_top_of_prime_card\n    (H : Subgroup G) [hp : Fact (Nat.card G).Prime] : H = ⊥ ∨ H = ⊤ := by\n  have : Finite G := Nat.finite_of_card_ne_zero hp.1.ne_zero\n  have := card_subgroup_dvd_card H\n  rwa [Nat.dvd_prime hp.1, ← eq_bot_iff_card, card_eq_iff_eq_top] at this", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/SpecificGroups/Cyclic/Subgroup.lean#L115-L118": "theorem powers_eq_top_of_prime_card {p : ℕ}\n    [hp : Fact p.Prime] (h : Nat.card G = p) {g : G} (hg : g ≠ 1) : Submonoid.powers g = ⊤ := by\n  ext x\n  simp [mem_powers_of_prime_card h hg]", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/SpecificGroups/Cyclic/Subgroup.lean#L108-L112": "theorem mem_powers_of_prime_card {p : ℕ} [hp : Fact p.Prime]\n    (h : Nat.card G = p) {g g' : G} (hg : g ≠ 1) : g' ∈ Submonoid.powers g := by\n  have : Finite G := Nat.finite_of_card_ne_zero (h ▸ hp.1.ne_zero)\n  rw [mem_powers_iff_mem_zpowers]\n  exact mem_zpowers_of_prime_card h hg", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Algebra/Group/Subgroup/Defs.lean#L601-L603": "class Normal : Prop where\n  /-- `H` is closed under conjugation -/\n  conj_mem : ∀ n, n ∈ H → ∀ g : G, g * n * g⁻¹ ∈ H", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Algebra/Group/Subgroup/Defs.lean#L623-L624": "instance (priority := 100) normal_of_isMulCommutative [IsMulCommutative G] (H : Subgroup G) :\n    H.Normal := ⟨by simp [mul_comm']⟩", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/Subgroup/Simple.lean#L69-L70": "instance {C : Type*} [CommGroup C] [IsSimpleGroup C] : IsSimpleOrder (Subgroup C) :=\n  ⟨fun H => H.normal_of_isMulCommutative.eq_bot_or_eq_top⟩", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Assembly/Reduction.lean#L63-L65": "  by_cases hcomm : ∀ a b : G, a * b = b * a\n  · exact hab G hcomm\n  have hnonab : ∃ a b : G, a * b ≠ b * a := by push Not at hcomm; exact hcomm", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Assembly/InCatalog.lean#L12-L20": "theorem abelian_simple (G : Type) [Group G] [Finite G] [IsSimpleGroup G]\n    (hcomm : ∀ a b : G, a * b = b * a) : InCatalog G := by\n  let _ : CommGroup G := { ‹Group G› with mul_comm := hcomm }\n  have hp : (Nat.card G).Prime := IsSimpleGroup.prime_card\n  have : Fact (Nat.card G).Prime := ⟨hp⟩\n  refine ⟨.cyclic _ hp, ⟨mulEquivOfPrimeCardEq rfl ?_⟩⟩\n  have : NeZero (Nat.card G) := ⟨hp.ne_zero⟩\n  change Nat.card (Multiplicative (ZMod (Nat.card G))) = Nat.card G\n  rw [Nat.card_congr Multiplicative.toAdd, Nat.card_zmod]", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Algebra/Group/Equiv/Defs.lean#L223-L224": "protected theorem map_mul (f : M ≃* N) : ∀ x y, f (x * y) = f x * f y :=\n  map_mul f", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Algebra/Group/Equiv/Defs.lean#L71-L73": "/-- `MulEquiv α β` is the type of an equiv `α ≃ β` which preserves multiplication. -/\n@[to_additive]\nstructure MulEquiv (M N : Type*) [Mul M] [Mul N] extends M ≃ N, M →ₙ* N", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/SpecificGroups/Alternating.lean#L89-L90": "theorem mem_alternatingGroup {f : Perm α} : f ∈ alternatingGroup α ↔ sign f = 1 :=\n  sign.mem_ker", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/SpecificGroups/Alternating.lean#L72-L73": "def alternatingGroup : Subgroup (Perm α) :=\n  sign.ker", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/SpecificGroups/Alternating.lean#L136-L138": "theorem card_alternatingGroup [Nontrivial α] :\n    card (alternatingGroup α) = (card α).factorial / 2 :=\n  Nat.eq_div_of_mul_eq_right two_ne_zero (two_mul_card_alternatingGroup.trans card_perm)", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/SpecificGroups/Alternating.lean#L128-L130": "theorem two_mul_nat_card_alternatingGroup [Nontrivial α] :\n    2 * Nat.card (alternatingGroup α) = Nat.card (Perm α) := by\n  simp only [← alternatingGroup.index_eq_two (α := α), index_mul_card]", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/SpecificGroups/Alternating/Simple.lean#L200-L206": "theorem isSimpleGroup (hα : 5 ≤ Nat.card α) :\n    IsSimpleGroup (alternatingGroup α) where\n  exists_pair_ne := by\n    rw [← _root_.nontrivial_iff]\n    refine nontrivial_of_three_le_card ?_\n    simpa using le_trans (by simp) hα\n  eq_bot_or_eq_top_of_normal H _ := normal_subgroup_eq_bot_or_eq_top hα", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/OrderOfElement.lean#L513-L518": "section PPrime\nvariable {x n} {p : ℕ} [hp : Fact p.Prime]\n\n@[to_additive]\ntheorem orderOf_eq_prime_iff : orderOf x = p ↔ x ^ p = 1 ∧ x ≠ 1 := by\n  rw [orderOf, minimalPeriod_eq_prime_iff, isPeriodicPt_mul_iff_pow_eq_one, IsFixedPt, mul_one]", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/Subgroup/Centralizer.lean#L53-L56": "lemma mem_centralizer_singleton_iff {g k : G} :\n    k ∈ Subgroup.centralizer {g} ↔ Commute k g := by\n  simp only [mem_centralizer_iff, Set.mem_singleton_iff, forall_eq]\n  exact eq_comm", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/Subgroup/Centralizer.lean#L36-L37": "theorem mem_centralizer_iff {g : G} {s : Set G} : g ∈ centralizer s ↔ ∀ h ∈ s, h * g = g * h :=\n  Iff.rfl", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/Subgroup/Centralizer.lean#L80-L81": "theorem centralizer_eq_top_iff_subset {s : Set G} : centralizer s = ⊤ ↔ s ⊆ center G :=\n  SetLike.ext'_iff.trans Set.centralizer_eq_top_iff_subset", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/Index.lean#L962-L965": "theorem Subgroup.index_centralizer_eq_ncard {G : Type*} [Group G] (g : G) :\n    (Subgroup.centralizer {g}).index = (conjugatesOf g).ncard := by\n  rw [← stabilizer_comap_conj_eq_centralizer_singleton, Subgroup.index_comap, Subgroup.relIndex,\n    stabilizer_subgroupOf, index_stabilizer, orbit_range_conj_eq_conjugatesOf]", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/Index.lean#L360-L361": "theorem index_mul_card : H.index * Nat.card H = Nat.card G := by\n  rw [mul_comm, card_mul_index]", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/GroupAction/Quotient.lean#L184-L187": "theorem card_orbit_mul_card_stabilizer_eq_card_group (b : X) [Fintype G] [Fintype \u003c| orbit G b]\n    [Fintype \u003c| stabilizer G b] :\n    Fintype.card (orbit G b) * Fintype.card (stabilizer G b) = Fintype.card G := by\n  rw [← Fintype.card_prod, Fintype.card_congr (orbitProdStabilizerEquivGroup G b)]", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/GroupAction/ConjAct.lean#L212-L220": "theorem orbit_eq_carrier_conjClasses (g : G) :\n    orbit (ConjAct G) g = (ConjClasses.mk g).carrier := by\n  ext h\n  rw [ConjClasses.mem_carrier_iff_mk_eq, ConjClasses.mk_eq_mk_iff_isConj, mem_orbit_conjAct]\n\ntheorem stabilizer_eq_centralizer (g : G) :\n    stabilizer (ConjAct G) g = centralizer {toConjAct g} :=\n  le_antisymm (fun _ hg _ h ↦ h ▸ eq_mul_inv_iff_mul_eq.mp hg.symm) fun _ h =>\n    mul_inv_eq_of_eq_mul (h g rfl).symm", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/GroupAction/Quotient.lean#L414-L422": "theorem ConjClasses.card_carrier {G : Type*} [Group G] [Fintype G] (g : G)\n    [Fintype (ConjClasses.mk g).carrier] [Fintype \u003c| MulAction.stabilizer (ConjAct G) g] :\n    Fintype.card (ConjClasses.mk g).carrier =\n      Fintype.card G / Fintype.card (MulAction.stabilizer (ConjAct G) g) := by\n  classical\n  rw [Fintype.card_congr \u003c| ConjAct.toConjAct (G := G) |>.toEquiv]\n  rw [← MulAction.card_orbit_mul_card_stabilizer_eq_card_group (ConjAct G) g, Nat.mul_div_cancel]\n  · simp_rw [ConjAct.orbit_eq_carrier_conjClasses]\n  · exact Fintype.card_pos_iff.mpr inferInstance", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Algebra/Group/Subgroup/Defs.lean#L684-L685": "theorem mem_normalizer_iff : g ∈ normalizer H ↔ ∀ h, h ∈ H ↔ g * h * g⁻¹ ∈ H :=\n  mem_set_normalizer_iff", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Open/LocalVocabulary.lean#L20-L21": "@[expose] def IsTwoLocal {G : Type*} [Group G] (H : Subgroup G) : Prop :=\n  ∃ P : Subgroup G, P ≠ ⊥ ∧ IsPGroup 2 P ∧ H = Subgroup.normalizer (P : Set G)", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/Index.lean#L55-L56": "noncomputable def index : ℕ :=\n  Nat.card (G ⧸ H)", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/Index.lean#L949-L956": "@[to_additive] theorem index_stabilizer :\n    (stabilizer G x).index = (orbit G x).ncard :=\n  (Nat.card_congr (MulAction.orbitEquivQuotientStabilizer G x)).symm.trans\n    (Nat.card_coe_set_eq (orbit G x))\n\n@[to_additive] theorem index_stabilizer_of_transitive [IsPretransitive G X] :\n    (stabilizer G x).index = Nat.card X := by\n  rw [index_stabilizer, orbit_eq_univ, Set.ncard_univ]", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Algebra/Module/LinearMap/Defs.lean#L69-L74": "structure IsLinearMap (R : Type u) {M : Type v} {M₂ : Type w} [Semiring R] [AddCommMonoid M]\n  [AddCommMonoid M₂] [Module R M] [Module R M₂] (f : M → M₂) : Prop where\n  /-- A linear map preserves addition. -/\n  map_add : ∀ x y, f (x + y) = f x + f y\n  /-- A linear map preserves scalar multiplication. -/\n  map_smul : ∀ (c : R) (x), f (c • x) = c • f x", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Blueprint/Catalog.lean#L14-L21": "@[expose] def classicalTags : Finset StatedLieTag :=\n  {.PSL, .PSU, .PSp, .POmegaOdd, .POmegaPlus, .POmegaMinus}\n\n@[expose] def chevalleyExceptionalTags : Finset StatedLieTag :=\n  {.G2, .F4, .E6, .E7, .E8, .twistedE6, .trialityD4}\n\n@[expose] def reeTitsTags : Finset StatedLieTag :=\n  {.twistedG2, .twistedF4, .Tits}", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Blueprint/Catalog.lean#L137-L141": "@[expose] def LieModel (G : Type) [Group G] (t : StatedLieTag) (n p f : ℕ) : Prop :=\n  (t ∈ classicalTags ∧ StatedClassicalModel G t n p f) ∨\n    (n = 0 ∧ t ∈ chevalleyExceptionalTags ∧ ChevalleyExceptionalModel G t p f) ∨\n    (n = 0 ∧ t ∈ reeTitsTags ∧ ReeTitsModel G t p f) ∨\n    (n = 0 ∧ t = .twistedB2 ∧ SuzukiModel G p f)", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Open/LocalVocabulary.lean#L12-L18": "@[expose] def IsElemAbelian (p : ℕ) {G : Type*} [Group G] (E : Subgroup G) : Prop :=\n  IsMulCommutative E ∧ ∀ x ∈ E, x ^ p = 1\n\n@[expose] noncomputable def pRank (p : ℕ) {G : Type*} [Group G] [Finite G] (H : Subgroup G) : ℕ :=\n  sSup {k | ∃ E : Subgroup G, E ≤ H ∧ IsElemAbelian p E ∧ Nat.card E = p ^ k}\n\n@[expose] noncomputable def twoRank (G : Type*) [Group G] [Finite G] : ℕ := pRank 2 (⊤ : Subgroup G)", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Open/LocalVocabulary.lean#L36-L37": "@[expose] noncomputable def evenRank (G : Type*) [Group G] [Finite G] : ℕ :=\n  sSup {k | ∃ (p : ℕ) (H : Subgroup G), p.Prime ∧ p ≠ 2 ∧ IsTwoLocal H ∧ pRank p H = k}", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Open/LocalVocabulary.lean#L32-L34": "@[expose] def IsCharTwoType (G : Type*) [Group G] : Prop :=\n  ∀ H : Subgroup G, IsTwoLocal H →\n    H ⊓ Subgroup.centralizer (pCoreOf 2 H : Set G) ≤ pCoreOf 2 H", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Foundations/KCore.lean#L35-L38": "abbrev KProperNonab (G : Type u) [Group G] : Prop :=\n  ∀ (K L : Subgroup G), K ≠ ⊤ → L ≤ K → ∀ [(L.subgroupOf K).Normal],\n    IsSimpleGroup (K ⧸ L.subgroupOf K) → (∃ a b : K ⧸ L.subgroupOf K, a * b ≠ b * a) →\n    C (K ⧸ L.subgroupOf K)", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Assembly/Reduction.lean#L91-L98": "    refine kProper_classification C hodd hab hdisc hlow hdich hcomp hqt hr3 hle G ?_\n    intro K L hKtop _ _ hsimp _\n    have hlt : Nat.card (K ⧸ L.subgroupOf K) \u003c n := by\n      calc Nat.card (K ⧸ L.subgroupOf K)\n          ≤ Nat.card K := Nat.le_of_dvd Nat.card_pos (Subgroup.card_quotient_dvd_card _)\n        _ \u003c Nat.card (⊤ : Subgroup G) := Subgroup.card_lt_of_lt (lt_top_iff_ne_top.2 hKtop)\n        _ = n := by rw [Subgroup.card_top, hn]\n    exact ih _ hlt (K ⧸ L.subgroupOf K) rfl", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Blueprint/NativeSporadic.lean#L29-L31": "@[expose] def M11 : Subgroup (Equiv.Perm (Fin 11)) :=\n  Subgroup.closure {(List.formPerm [1, 9] * List.formPerm [3, 10] * List.formPerm [4, 6] * List.formPerm [7, 8]),\n    (List.formPerm [0, 3, 2, 7] * List.formPerm [1, 4, 5, 8])}", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Milestones/CAT_native_realization.lean#L55-L59": "  | .M11, _ => Sporadic.Mathieu.fam_m11_simplicity\n  | .M12, _ => Sporadic.Mathieu.fam_m12_simplicity\n  | .M22, _ => Sporadic.Mathieu.fam_m22_simplicity\n  | .M23, _ => Sporadic.Mathieu.fam_m23_simplicity\n  | .M24, _ => Sporadic.Mathieu.fam_m24_simplicity", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Milestones/CL_LIT_Monster_existence_Griess_Conway.lean#L16-L22": "theorem _root_.CFSG.Milestones.cl_lit_monster_existence_griess_conway_1 :\n    ∃ (G : Type) (_ : Group G) (_ : Finite G), IsSimpleGroup G ∧ Nat.card G = monsterOrder ∧\n      ∃ a z : G, MonsterIsF1Type a z ∧ ¬ IsConj a z ∧\n        ∀ t : G, orderOf t = 2 → IsConj a t ∨ IsConj z t :=\n  CFSG.Monster.Existence.Compat.compat_one_of_stroth\n    fun d₀ hd₀ hrank G _ _ _ d hd hc =>\n      CFSG.Milestones.cl_lit_stroth_leon_sims_baby_monster_recognition_models d₀ hd₀ hrank G d hd hc", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Milestones/CL_LIT_Monster_existence_Griess_Conway.lean#L44-L47": "theorem cl_lit_monster_existence_griess_conway :\n    MonsterExistenceStatement MGriess :=\n  monsterExistenceStatement_MGriess_of_recognition fun d₀ hd₀ hrank G _ _ _ d hd hc =>\n    cl_lit_stroth_leon_sims_baby_monster_recognition_models d₀ hd₀ hrank G d hd hc", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Order/JordanHolder.lean#L455-L459": "theorem jordan_holder (s₁ s₂ : CompositionSeries X)\n    (hb : s₁.head = s₂.head) (ht : s₁.last = s₂.last) :\n    Equivalent s₁ s₂ := by\n  induction hle : s₁.length generalizing s₁ s₂ with\n  | zero => rw [eq_of_head_eq_head_of_last_eq_last_of_length_eq_zero hb ht hle]", "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Order/JordanHolder.lean#L266-L269": "def Equivalent (s₁ s₂ : CompositionSeries X) : Prop :=\n  ∃ f : Fin s₁.length ≃ Fin s₂.length,\n    ∀ i : Fin s₁.length, Iso (s₁ (Fin.castSucc i), s₁ i.succ)\n      (s₂ (Fin.castSucc (f i)), s₂ (Fin.succ (f i)))", "https://github.com/AxiomMath/CFSG-applications/blob/15cab20add0a9f7ebe69fa8907e8b8f20267049f/unconditional/CFSGOutsideClean/HallPaige.lean#L60-L61": "theorem isGood_of_hasCompleteMapping {G : Type*} [Group G] [Finite G] (h : HasCompleteMapping G) : IsGood G :=\n  CFSGOutside.HallPaige.isGood_of_hasCompleteMapping h", "https://github.com/AxiomMath/CFSG-applications/blob/15cab20add0a9f7ebe69fa8907e8b8f20267049f/unconditional/CFSGOutsideClean/VanDamHaemersGD12.lean#L22-L24": "theorem cage_moore : Fintype.card (Fin 126) = 126 ∧ cage.Connected ∧ (∀ v, cage.degree v = 3) ∧\n    Nonempty (cage.Coloring Bool) ∧ ∀ (v : Fin 126) (c : cage.Walk v v), c.IsCycle → 12 ≤ c.length :=\n  CFSGOutside.VanDamHaemersGD12.cage_moore", "https://github.com/AxiomMath/CFSG-applications/blob/15cab20add0a9f7ebe69fa8907e8b8f20267049f/unconditional/CFSGOutsideClean/VanDamHaemersGD12.lean#L27-L31": "theorem iso_cage_of_moore {V : Type} [Fintype V] [DecidableEq V] (T : SimpleGraph V) [DecidableRel T.Adj]\n    (hcard : Fintype.card V = 126) (hconn : T.Connected) (hdeg : ∀ v, T.degree v = 3)\n    (col : T.Coloring Bool) (hcyc : ∀ (v : V) (c : T.Walk v v), c.IsCycle → 12 ≤ c.length) :\n    Nonempty (T ≃g cage) :=\n  CFSGOutside.VanDamHaemersGD12.iso_cage_of_moore T hcard hconn hdeg col hcyc", "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Assembly/LowTwoRank.lean#L51-L68": "theorem low_two_rank\n    (G : Type) [Group G] [Finite G] [IsSimpleGroup G]\n    (hnonab : ∃ a b : G, a * b ≠ b * a) (heven : Even (Nat.card G))\n    (hrank : twoRank G ≤ 2) : InCatalog G := by\n  have h2 : twoRank G = 2 := le_antisymm hrank (two_le_twoRank G hnonab heven)\n  rcases rank_two_isomorphism_types G hnonab h2 with\n    ⟨p, f, -, -, -, h⟩ | ⟨p, f, hp, hp2, -, h⟩ | ⟨p, f, -, -, -, h⟩ | h | h | h\n  · exact ClassicalModels.statedClassicalModel_PSL_two_inCatalog G p f h\n  · refine ClassicalModels.statedClassicalModel_PSL_inCatalog G 3 p f le_rfl h ?_ (by simp)\n    intro he\n    have hodd : Odd (p ^ f) := (hp.odd_of_ne_two hp2).pow\n    rw [(Prod.mk.inj he).2] at hodd\n    exact (by decide : ¬ Odd 2) hodd\n  · exact ClassicalModels.statedClassicalModel_PSU_inCatalog G 3 p f h\n  · exact ClassicalModels.statedClassicalModel_PSU_inCatalog G 3 2 2 h\n  · have h7 : 5 ≤ 7 := by norm_num\n    exact ⟨.alternating 7 h7, h⟩\n  · exact inCatalog_of_mulEquiv_m11 G h"};
const declarations={"symbols": {}, "aliases": {}};
const indexUrl="source-index.js?v=4dd4d5bbc3";
const repositories={"mathlib4": "Mathlib", "lean4": "Lean", "CFSG": "Axiom", "CFSG-applications": "Axiom"};
const liveContexts={"https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/Subgroup/Simple.lean#L37-L39": {"before": "import Mathlib\n\nnamespace Reading\nvariable (G : Type*) [Group G]\n\n", "after": "\nend Reading\n"}, "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Milestones/CAT_native_realization.lean#L34-L37": {"before": "import Mathlib\n\nnamespace Reading\n\n", "after": "\nend Reading\n", "prompt": "Delete [Fact p.Prime]. Which step still needs p to be prime?"}, "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Milestones/CAT_native_realization.lean#L39-L41": {"before": "import Mathlib\n\nnamespace Reading\n\n", "after": "\nend Reading\n", "prompt": "Replace 5 ≤ n with 4 ≤ n. The proof now needs a fact that fails for A₄."}, "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Sporadic/Mathieu/M11.lean#L13-L18": {"before": "module\npublic import Mathlib\npublic section\n\nnamespace Reading\nnamespace NativeSporadic\n@[expose] def M11 : Subgroup (Equiv.Perm (Fin 11)) :=\n  Subgroup.closure {(List.formPerm [1, 9] * List.formPerm [3, 10] * List.formPerm [4, 6] * List.formPerm [7, 8]),\n    (List.formPerm [0, 3, 2, 7] * List.formPerm [1, 4, 5, 8])}\nend NativeSporadic\n\n", "after": "\nend Reading\n", "prompt": "Change one entry in m11gA. Is the last equality still true by definition?"}, "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Assembly/Defs.lean#L35-L36": {"before": "module\npublic import Mathlib\npublic section\n\nnamespace Reading\n\n", "after": "\nend Reading\n"}, "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Data/ZMod/Defs.lean#L138-L140": {"before": "import Mathlib\n\nnamespace Reading\n\n", "after": "\nend Reading\n"}, "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Data/ZMod/Defs.lean#L162-L165": {"before": "import Mathlib\n\nnamespace Reading\nopen ZMod\n\n", "after": "\nend Reading\n"}, "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/Coset/Card.lean#L72-L73": {"before": "import Mathlib\n\nnamespace Reading\nopen Subgroup\nvariable {α : Type*} [Group α]\n\n", "after": "\nend Reading\n", "prompt": "Replace ∣ with =. Where did the number of cosets go?"}, "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/Coset/Card.lean#L56-L58": {"before": "import Mathlib\n\nnamespace Reading\nopen Subgroup\nvariable {α : Type*} [Group α]\n\n", "after": "\nend Reading\n"}, "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/SpecificGroups/Cyclic/Subgroup.lean#L88-L92": {"before": "import Mathlib\n\nnamespace Reading\nopen Subgroup\nvariable {G : Type*} [Group G]\n\n", "after": "\nend Reading\n", "prompt": "Remove the hypothesis that the order is prime. Which divisibility argument breaks?"}, "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/SpecificGroups/Cyclic/Subgroup.lean#L115-L118": {"before": "import Mathlib\n\nnamespace Reading\nopen Subgroup Submonoid\nvariable {G : Type*} [Group G]\n\n", "after": "\nend Reading\n"}, "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/SpecificGroups/Cyclic/Subgroup.lean#L108-L112": {"before": "import Mathlib\n\nnamespace Reading\nopen Subgroup Submonoid\nvariable {G : Type*} [Group G]\n\n", "after": "\nend Reading\n"}, "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Algebra/Group/Subgroup/Defs.lean#L601-L603": {"before": "import Mathlib\n\nnamespace Reading\nvariable {G : Type*} [Group G] (H : Subgroup G)\n\n", "after": "\nend Reading\n"}, "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Algebra/Group/Subgroup/Defs.lean#L623-L624": {"before": "import Mathlib\n\nnamespace Reading\nopen Subgroup\nvariable {G : Type*} [Group G]\n\n", "after": "\nend Reading\n"}, "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/Subgroup/Simple.lean#L69-L70": {"before": "import Mathlib\n\nnamespace Reading\n\n", "after": "\nend Reading\n"}, "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Algebra/Group/Equiv/Defs.lean#L223-L224": {"before": "import Mathlib\n\nnamespace Reading\nvariable {M N : Type*} [Mul M] [Mul N]\n\n", "after": "\nend Reading\n"}, "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/SpecificGroups/Alternating.lean#L89-L90": {"before": "import Mathlib\n\nnamespace Reading\nopen Equiv Equiv.Perm Subgroup Fintype\nvariable {α : Type*} [Fintype α] [DecidableEq α]\n\n", "after": "\nend Reading\n"}, "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/SpecificGroups/Alternating.lean#L72-L73": {"before": "import Mathlib\n\nnamespace Reading\nopen Equiv Equiv.Perm Subgroup Fintype\nvariable (α : Type*) [Fintype α] [DecidableEq α]\n\n", "after": "\nend Reading\n"}, "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/SpecificGroups/Alternating.lean#L136-L138": {"before": "import Mathlib\n\nnamespace Reading\nopen Equiv Equiv.Perm Subgroup Fintype\nvariable {α : Type*} [Fintype α] [DecidableEq α]\n\n", "after": "\nend Reading\n", "prompt": "Try changing the divisor from 2 to 3. How does Lean use the sign of a permutation?"}, "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/SpecificGroups/Alternating.lean#L128-L130": {"before": "import Mathlib\n\nnamespace Reading\nopen Equiv Equiv.Perm Subgroup Fintype\nvariable {α : Type*} [Fintype α] [DecidableEq α]\n\n", "after": "\nend Reading\n"}, "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/SpecificGroups/Alternating/Simple.lean#L200-L206": {"before": "import Mathlib\n\nnamespace Reading\nopen Equiv Equiv.Perm Subgroup Fintype\nvariable {α : Type*} [Fintype α] [DecidableEq α]\nopen alternatingGroup\n\n", "after": "\nend Reading\n"}, "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/OrderOfElement.lean#L513-L518": {"before": "import Mathlib\n\nnamespace Reading\nopen Function\nvariable {G : Type*} [Monoid G] (x : G) (n : ℕ)\n\n", "after": "\nend PPrime\nend Reading\n"}, "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/Subgroup/Centralizer.lean#L53-L56": {"before": "import Mathlib\n\nnamespace Reading\nopen Subgroup\nvariable {G : Type*} [Group G]\n\n", "after": "\nend Reading\n"}, "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/Subgroup/Centralizer.lean#L36-L37": {"before": "import Mathlib\n\nnamespace Reading\nopen Subgroup\nvariable {G : Type*} [Group G]\n\n", "after": "\nend Reading\n"}, "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/Subgroup/Centralizer.lean#L80-L81": {"before": "import Mathlib\n\nnamespace Reading\nopen Subgroup\nvariable {G : Type*} [Group G]\n\n", "after": "\nend Reading\n"}, "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/Index.lean#L962-L965": {"before": "import Mathlib\n\nnamespace Reading\nopen MulAction ConjAct Subgroup\n\n", "after": "\nend Reading\n"}, "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/Index.lean#L360-L361": {"before": "import Mathlib\n\nnamespace Reading\nopen Subgroup\nvariable {G : Type*} [Group G] (H : Subgroup G)\n\n", "after": "\nend Reading\n"}, "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/GroupAction/Quotient.lean#L184-L187": {"before": "import Mathlib\n\nnamespace Reading\nopen MulAction\nvariable (G : Type*) [Group G] {X : Type*} [MulAction G X]\n\n", "after": "\nend Reading\n"}, "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/GroupAction/ConjAct.lean#L212-L220": {"before": "import Mathlib\n\nnamespace Reading\nopen MulAction Subgroup ConjAct\nvariable {G : Type*} [Group G]\n\n", "after": "\nend Reading\n"}, "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/GroupAction/Quotient.lean#L414-L422": {"before": "import Mathlib\n\nnamespace Reading\n\n", "after": "\nend Reading\n"}, "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Algebra/Group/Subgroup/Defs.lean#L684-L685": {"before": "import Mathlib\n\nnamespace Reading\nvariable {G : Type*} [Group G] {H : Subgroup G} {g : G}\nopen Subgroup\n\n", "after": "\nend Reading\n"}, "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Open/LocalVocabulary.lean#L20-L21": {"before": "module\npublic import Mathlib\npublic section\n\nnamespace Reading\n\n", "after": "\nend Reading\n"}, "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/Index.lean#L55-L56": {"before": "import Mathlib\n\nnamespace Reading\nvariable {G : Type*} [Group G] (H : Subgroup G)\n\n", "after": "\nend Reading\n"}, "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/GroupTheory/Index.lean#L949-L956": {"before": "import Mathlib\n\nnamespace MulAction.Reading\nopen MulAction\nvariable (G : Type*) [Group G] {X : Type*} [MulAction G X] (x : X)\n\n", "after": "\nend MulAction.Reading\n"}, "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Algebra/Module/LinearMap/Defs.lean#L69-L74": {"before": "import Mathlib\n\nnamespace Reading\nuniverse u v w\n\n", "after": "\nend Reading\n"}, "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Open/LocalVocabulary.lean#L12-L18": {"before": "module\npublic import Mathlib\npublic section\n\nnamespace Reading\n\n", "after": "\nend Reading\n"}, "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Open/LocalVocabulary.lean#L36-L37": {"before": "module\npublic import Mathlib\npublic section\n\nnamespace Reading\n@[expose] def IsElemAbelian (p : ℕ) {G : Type*} [Group G] (E : Subgroup G) : Prop :=\n  IsMulCommutative E ∧ ∀ x ∈ E, x ^ p = 1\n\n@[expose] noncomputable def pRank (p : ℕ) {G : Type*} [Group G] [Finite G] (H : Subgroup G) : ℕ :=\n  sSup {k | ∃ E : Subgroup G, E ≤ H ∧ IsElemAbelian p E ∧ Nat.card E = p ^ k}\n\n@[expose] noncomputable def twoRank (G : Type*) [Group G] [Finite G] : ℕ := pRank 2 (⊤ : Subgroup G)\n\n@[expose] def IsTwoLocal {G : Type*} [Group G] (H : Subgroup G) : Prop :=\n  ∃ P : Subgroup G, P ≠ ⊥ ∧ IsPGroup 2 P ∧ H = Subgroup.normalizer (P : Set G)\n\n", "after": "\nend Reading\n"}, "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Blueprint/NativeSporadic.lean#L29-L31": {"before": "module\npublic import Mathlib\npublic section\n\nnamespace Reading\n\n", "after": "\nend Reading\n"}, "https://github.com/leanprover-community/mathlib4/blob/fc4f59e577feb1a4956671bc04ac18aaaf8cd842/Mathlib/Order/JordanHolder.lean#L266-L269": {"before": "import Mathlib\n\nnamespace Reading\nopen JordanHolderLattice\nvariable {X : Type*} [Lattice X] [JordanHolderLattice X]\n\n", "after": "\nend Reading\n"}, "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Milestones/CAT_native_realization.lean#L89-L94": {"before": "import Mathlib\n\nnamespace Reading\n\ntheorem cat_native_realization_cyclic (p : ℕ) [Fact p.Prime] :\n    Finite (Multiplicative (ZMod p)) ∧ IsSimpleGroup (Multiplicative (ZMod p)) :=\n  ⟨inferInstance, isSimpleGroup_of_prime_card (by\n    rw [Nat.card_congr Multiplicative.toAdd, Nat.card_zmod])⟩\n\n", "after": "\nend Reading\n"}, "https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Milestones/CAT_native_realization.lean#L96-L101": {"before": "import Mathlib\n\nnamespace Reading\n\ntheorem cat_native_realization_alternating (n : ℕ) (hn : 5 ≤ n) :\n    Finite (alternatingGroup (Fin n)) ∧ IsSimpleGroup (alternatingGroup (Fin n)) := by\n  exact ⟨inferInstance, alternatingGroup.isSimpleGroup (by simpa using hn)⟩\n\n", "after": "\nend Reading\n"}};
const variants={"https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Milestones/CAT_native_realization.lean#L34-L37": {"key": "nonzero", "original": "[Fact p.Prime]", "replacement": "[NeZero p]", "expected": "Fact (Nat.Prime p)", "label": "Try p ≠ 0 instead", "restore": "Restore prime p", "message": "Lean needs Fact (Nat.Prime p)", "hint": "Take p = 6. The group is finite. But 0, 2 and 4 form a proper nontrivial normal subgroup, so the group is no longer simple.", "prompt": "This change leaves a gap. Replace [NeZero p] with [Fact p.Prime] to repair the proof."}};
const annotationsUrl="lean-annotations.js?v=c98d862b02";
const inlineReadings={};
const leanVersion="4.36.0";
function liveExample(key, symbol){return symbol ? null : folios[key]?.example}
document.querySelectorAll('[data-lean-parallel]').forEach(panel=>{
 function select(term){
  const key=Number(term.dataset.pair)
  for(const other of panel.querySelectorAll('.term'))other.setAttribute('aria-pressed',Number(other.dataset.pair)===key)
  panel.querySelectorAll('.gloss span').forEach((node,i)=>node.hidden=i!==key)
 }
 panel.querySelectorAll('.term').forEach(term=>{
  term.addEventListener('click',()=>select(term))
  term.addEventListener('focus',()=>select(term))
 })
})

// SubVerso supplies resolved names and types. Pinned sources supply the declaration text.
function declarationReader({drawer,reader,frame,view,link,buttons,phrase,section,loadRecord,updateReading,currentPassage}){
 const {symbols,aliases}=declarations
 const get=id=>document.getElementById(id)
 const heading=get('lean-heading'),hint=get('lean-hint')
 const back=get('lean-back'),tip=get('declaration-tip'),guide=get('lean-guide')
 const inspect=get('lean-inspect')
 const modifier=/Mac|iPhone|iPad/.test(globalThis.navigator?.platform)?'⌘':'Ctrl'
 const table=key=>Object.assign(Object.create(null),declarations[key])
 const sources=table('locations'),signatures=table('signatures'),spellings=table('spellings')
 const scope=table('bindings'),overrides=table('overrides')
 const syntax={
  Prop:'The universe of propositions. A term of a proposition is a proof of it.',
  Type:'A universe of types. Type on its own means Type 0.',
  '∀':'For every value of the specified type, the proposition holds.'
 }
 let stack=[],base,current=null,hot=null,selected=null
 function info(source){
  const [file,range]=source.split('#'),repo=file.split('/')[4]
  const owner=repositories[repo]||repo
  const numbers=[...new Set(range.replaceAll('L','').split('-'))].join('–')
  return {owner,lines:file.split('/').at(-1)+' · '+numbers}
 }
 function sourceLink(url){
  link.hidden=url.startsWith('local:')
  if(link.hidden){
   link.removeAttribute('href')
   link.removeAttribute('title')
   return
  }
  const {owner,lines}=info(url)
  link.href=url
  link.textContent=owner+' source ↗'
  link.title=lines
 }
 // A move between names should never blank the popup. Pending opens are
 // independent of the grace period for moving onto the popup itself.
 const previews=new WeakMap()
 let pending=null,openTimer,closeTimer
 function cancelOpen(){
  clearTimeout(openTimer)
  pending=null
 }
 function hide(){
  cancelOpen()
  clearTimeout(closeTimer)
  hot?.removeAttribute('aria-describedby')
  hot=null
  tip.hidden=true
 }
 function clearSelection(focus=false){
  if(!selected)return
  const el=selected
  selected=null
  el.setAttribute('aria-expanded','false')
  inspect.hidden=true
  if(focus){el.focus({preventScroll:true});hide()}
 }
 // A short signature is useful even when the full declaration isn't bundled.
 // Keep this selection independent of the transient hover and definition stack.
 function inspectName(el){
  hide()
  if(selected===el){clearSelection(true);return}
  clearSelection()
  const {name,data}=previews.get(el)
  selected=el
  el.setAttribute('aria-expanded','true')
  const {owner,lines}=info(data.source)
  inspect.querySelector('strong').textContent=name
  inspect.querySelector('code').textContent=data.signature||data.code||''
  inspect.querySelector('p').textContent=data.hint||''
  const source=inspect.querySelector('a')
  source.href=data.source
  source.title=owner+' · '+lines
  source.setAttribute('aria-label','Open '+name+' on GitHub in a new tab')
  const close=inspect.querySelector('button')
  close.onclick=()=>clearSelection(true)
  inspect.hidden=false
  close.focus({preventScroll:true})
  const screen=reader.getBoundingClientRect(), box=inspect.getBoundingClientRect()
  if(box.bottom>screen.bottom)reader.scrollTop+=Math.min(box.bottom-screen.bottom+8,box.top-screen.top)
 }
 function preview(a){
  cancelOpen()
  clearTimeout(closeTimer)
  if(!a.isConnected||drawer.hidden||!previews.has(a))return
  if(a===selected){hide();return}
  if(hot===a&&!tip.hidden)return
  hot?.removeAttribute('aria-describedby')
  hot=a
  const {name,data}=previews.get(a)
  const loc=data.source?info(data.source):null
  const anchor=a.getBoundingClientRect(),edge=drawer.getBoundingClientRect()
  const area=frame.getBoundingClientRect()
  const top=Math.max(0,anchor.top),bottom=Math.min(innerHeight,anchor.bottom)
  // Keep the whole source available to the pointer. On small screens
  // prefer the space outside the code block and never cover the active line.
  const side=edge.left>=300
  const width=side?Math.min(380,edge.left-20):Math.min(380,innerWidth-24)
  const left=side?edge.left-width-8:Math.min(innerWidth-width-12,Math.max(12,anchor.left-18))
  const cap=Math.min(310,innerHeight*.45)
  let y=(top+bottom)/2,above=false,height=cap
  if(!side){
   const over=Math.min(area.top,top),under=Math.max(area.bottom,bottom)
   if(Math.max(over,innerHeight-under)>=Math.min(cap+16,200)){
    above=over>=innerHeight-under
    y=above?over-6:under+6
   }else{
    above=top>=innerHeight-bottom
    y=above?top-6:bottom+6
   }
   height=Math.max(40,Math.min(cap,(above?y:innerHeight-y)-8))
  }
  tip.querySelector('strong').textContent=name
  const lines=(data.signature||data.code||'').split('\n'),snippet=lines.slice(0,4).join('\n')
  const code=tip.querySelector('code')
  code.hidden=!snippet
  code.textContent=snippet.slice(0,255)+(lines.length>4||snippet.length>255?' …':'')
  tip.querySelector('p').textContent=data.hint||''
  const source=tip.querySelector('small')
  source.hidden=!loc
  source.textContent=!loc?'':loc.owner+' · '+loc.lines+' · '+(data.external?'Preview here':'Opens here')+' · '+modifier+'-click for GitHub'
  tip.style.maxHeight=height+'px'
  tip.style.width=width+'px'
  tip.style.left=left+'px'
  tip.hidden=false
  tip.scrollTop=0
  a.setAttribute('aria-describedby',tip.id)
  const h=tip.offsetHeight
  tip.style.top=Math.max(8,Math.min(side?y-h/2:above?y-h:y,innerHeight-h-8))+'px'
 }
 function schedule(el){
  if(el===selected){hide();return}
  clearTimeout(closeTimer)
  cancelOpen()
  if(el===hot)return
  pending=el
  openTimer=setTimeout(()=>preview(el),hot?60:100)
 }
 function enter(e){
  if(e.pointerType!=='touch')schedule(e.currentTarget)
 }
 // The pointer can stay on the same name across a tab switch or lazy redraw.
 // In those cases the browser need not issue a second pointerenter.
 function resumeHover(){
  if(drawer.hidden||hot||pending||!document.hasFocus()||!matchMedia('(any-hover:hover)').matches)return
  const el=view.querySelector(':is(a,.lean-type,.lean-keyword):hover')
  if(el&&previews.has(el))schedule(el)
 }
 function delayedHide(e){
  if(e&&e.currentTarget!==tip&&e.currentTarget!==hot&&e.currentTarget!==pending)return
  cancelOpen()
  clearTimeout(closeTimer)
  closeTimer=setTimeout(hide,260)
 }
 function bindPreview(el,name,data){
  previews.set(el,{name,data})
  el.addEventListener('pointerenter',enter)
  el.addEventListener('pointerleave',delayedHide)
  el.addEventListener('focus',()=>{if(el.matches(':focus-visible'))preview(el)})
  el.addEventListener('blur',()=>{if(el===hot)hide()})
 }
 tip.addEventListener('pointerenter',()=>{cancelOpen();clearTimeout(closeTimer)})
 tip.addEventListener('pointerleave',delayedHide)
 document.addEventListener('pointerdown',e=>{
  if(!tip.contains(e.target)&&!hot?.contains(e.target))hide()
 },{passive:true})
 reader.addEventListener('scroll',hide,{passive:true})
 frame.addEventListener('scroll',hide,{passive:true})
 frame.addEventListener('pointermove',e=>{
  if(!hot&&!pending&&e.pointerType==='mouse'&&e.target!==selected&&previews.has(e.target))schedule(e.target)
 },{passive:true})
 window.addEventListener('focus',()=>requestAnimationFrame(resumeHover))
 window.addEventListener('resize',hide)
 window.addEventListener('blur',hide)
 // Short editorial notes for the syntax used in the checked passages.
 const notes={
  theorem:'The name and statement come first. The expression after := proves the statement.',
  lemma:'This introduces a named result with its proof, just like theorem.',
  by:'Start a proof in steps. Lean gives the tactics that follow a goal to prove.',
  rw:'Use the equalities in brackets to rewrite the goal in order. Lean then tries to finish by reflexivity.',
  exact:'Give Lean a proof of the current goal.',
  have:'Introduce a fact or a local definition for the rest of the proof.',
  simp:'Apply simplification rules to the goal.',
  simpa:'Simplify the goal and try to finish it. With using, Lean also simplifies the proposed proof’s type.',
  using:'Supply the expression that should prove the simplified goal.',
  only:'Limit the simplifier to the listed rules and its built-in reductions.',
  ext:'Apply an extensionality lemma. For example, two subgroups are equal if they have the same elements.',
  cases:'Split the proof according to the possible forms of the chosen term.',
  with:'Introduce the branches of the case split.',
  'convert!':'Use a proof of a related statement and leave the necessary equalities as new goals.',
  rwa:'Rewrite, then look for a hypothesis that proves the result.',
  at:'Specify which hypothesis or goal the tactic should change.',
  refine:'Give a partial proof. The holes in it become new goals.',
  simp_rw:'Rewrite repeatedly with the given rules in order, including under binders.',
  classical:'Allow classical reasoning when Lean needs to decide whether a proposition holds.',
  def:'Give a name to a mathematical object or construction.',
  abbrev:'Define a shorthand that Lean can unfold readily.',
  fun:'Define a function by giving its arguments and the value it returns.',
  instance:'Provide a value that Lean can find automatically when it needs an instance of this class.',
  priority:'Set the order in which Lean should try this instance.',
  class:'Define a type whose instances Lean can search for automatically.',
  structure:'Define a type of records by listing their fields.',
  extends:'Inherit the fields of another structure.',
  where:'Introduce the fields or definitions that follow.',
  variable:'Declare parameters that later definitions and theorems can use.',
  protected:'Keep this name qualified when its namespace is opened.',
  section:'Begin a local scope for variables and other settings.',
  noncomputable:'Allow a definition to depend on objects that have no executable implementation.',
  to_additive:'Ask Lean to generate the corresponding additive declaration from a multiplicative one.',
  let:'Bind a name to a value within this expression.',
  intro:'Introduce a variable or assumption from the goal.',
  apply:'Use a theorem whose conclusion matches the goal and prove the remaining premises.',
  obtain:'Give names to the parts of a fact or witness.',
  induction:'Prove the result by induction on the specified object.',
  rcases:'Break a hypothesis into its constituent cases or witnesses.',
  match:'Choose a result according to the form of a value.',
  rfl:'Close a goal by reflexivity when the expressions agree by computation.',
  show:'Restate the target in a definitionally equal form.',
  inferInstance:'Ask Lean to supply the instance required by the expected type.'
 }
 function noteFor(token,keyword=false){
  if(Object.hasOwn(notes,token))return {keyword:true,hint:notes[token]}
  if(Object.hasOwn(syntax,token))return {keyword:true,hint:syntax[token]}
  return {keyword}
 }
 function resolve(token){
  const key=Object.hasOwn(aliases,token)?aliases[token]:token
  return Object.hasOwn(symbols,key)?[key,symbols[key]]:null
 }

 function externalSource(text,source,name,data){
  const el=document.createElement('a')
  el.href=source
  el.target='_blank'
  el.rel='noopener'
  el.className='lean-external'
  el.textContent=text
  el.dataset.destination=data.local?'binder':'definition'
  el.setAttribute('aria-label',text+' · preview '+(data.local?'binder':'definition')+' here')
  el.setAttribute('aria-controls','lean-inspect')
  el.setAttribute('aria-expanded','false')
  if(data.keyword)el.classList.add('lean-keyword')
  if(data.signature)el.classList.add('lean-type')
  bindPreview(el,name,{...data,source,external:true})
  el.addEventListener('click',e=>{
   e.stopPropagation()
   if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
   e.preventDefault()
   const pair=el.closest('[data-word]')
   if(!current&&pair)phrase(base.item,Number(pair.dataset.word))
   inspectName(el)
  })
  return el
 }

 // Tokenize the complete passage *before* splitting it into highlighted phrases.
 // Every coordinate, including SubVerso's, is a UTF-16 offset in this same string.
 const lex=/\/--?[\s\S]*?-\/|--[^\n]*|"(?:\\.|[^"\\])*"|\.?[\p{L}_][\p{L}\p{M}\p{N}_']*(?:\.[\p{L}_][\p{L}\p{M}\p{N}_']*)*|→ₙ\*|≃[g*]?|∃!?|⁻¹|[∀∧∨↔≠¬∈≤⊥⊤∣≥→]|(?<![:<>=])=(?![=>])|(?<!<)<(?![=>;])|(?<=\s)[*+^](?=\s)/gu
 function layout(code,tokens){
  const parts=[]
  let pos=0
  function fill(end){
   for(const m of code.slice(pos,end).matchAll(lex)){
    if(/^(?:--|\/-|")/.test(m[0]))continue
    const i=pos+m.index
    parts.push([i,i+m[0].length,'manual',m[0],''])
   }
  }
  for(const token of tokens||[]){
   if(token[0]<pos)continue
   fill(token[0])
   parts.push(token)
   pos=token[1]
  }
  fill(code.length)
  return parts
 }
 function drawPassage(code,tokens){
  const {url}=currentPassage()
  // A pasted excerpt has no compiler identities or upstream location.
  if(url.startsWith('local:'))return (text,box)=>box.append(text)
  const [file,range]=url.split('#L')
  const line=i=>file+'#L'+(parseInt(range,10)+code.slice(0,i).split('\n').length-1)
  const runs=layout(code,tokens)
  const bindings=new Map(),locals=new Map(),binderLines=new Map(),lines=code.split('\n')
  const baseLine=parseInt(range,10)
  for(const [since,at,terms,line] of scope[file]||[]){
   if(line)binderLines.set(at,line)
   if(since<=baseLine)for(const t of terms.split(' '))locals.set(t,at)
  }
  // SubVerso records a binder per variable identity. For source-only
  // passages, track explicit introductions and the pinned section context.
  const intro=/(?:[({[∀∃]|\b(?:intro|intros|ext|by_contra|by_cases|let|have|suffices|induction)\s+)([\p{L}\p{N}_' ]+?)(?=\s*(?:[:,∈|]|$))|\bfun\s+([^=↦\n]+?)(?=\s*(?:=>|↦))|(?:\bwith\s+|\| (?:_|succ) )([\p{L}\p{N}_' |]+?)(?=\s*(?:=>|$))|(?:obtain\s+|^\s*|\bwith\s+|\|\s*)⟨([\p{L}\p{N}_', -]+)⟩(?=\s*(?::|\||$))/gu
  const introductions=new Map()
  for(const [i,str] of lines.entries()){
   const names=new Set()
   for(const match of str.matchAll(intro)){
    const group=match.slice(1).find(Boolean)
    for(const name of group.match(/_?[\p{L}][\p{L}\p{N}_']*/gu)||[])names.add(name)
   }
   if(/\bhave\s*:=/.test(str))names.add('this')
   const branch=/^\s*\| (?:\.\w+ )?([a-z]\w*)\s*(?:_ |\+\s*\d+\s*)?=>/.exec(str)
   if(branch)names.add(branch[1])
   for(const group of str.matchAll(/\{([a-z](?: [a-z])*)\}/g))if(/_mem'/.test(str))for(const t of group[1].split(' '))names.add(t)
   introductions.set(i+baseLine,names)
  }
  let row=baseLine
  for(const [start,end,kind,full] of runs){
   const token=code.slice(start,end),n=baseLine+code.slice(0,start).split('\n').length-1
   while(row<=n){
    for(const t of introductions.get(row)||[])locals.set(t,row)
    row++
   }
   if(kind==='var'&&full!==''){
    bindings.set(start,baseLine+code.slice(0,Number(full)).split('\n').length-1)
   }else if((kind==='manual'||kind==='var')&&locals.has(token)&&!overrides[url]?.[token]&&!overrides[file]?.[token]&&!resolve(token)&&!sources[token]&&!spellings[token]){
    bindings.set(start,locals.get(token))
   }
  }
  function makeLink(run,text){
   const [start,end,kind,full,sig]=run
   const token=code.slice(start,end)
   if(/^_+$/.test(token))return document.createTextNode(text)
   const local=kind==='var'||bindings.has(start)
   const keyword=kind==='keyword'||kind==='sort'
   const original=kind==='const'?full.replace(/^(MulAction\.)?Reading\./,'$1'):token
   const short=original.replace(/^\./,'')
   // Authored disambiguations are scoped to the excerpt or file. A
   // compiler-resolved constant always takes precedence over those hints.
   let canonical=original
   if(!local&&kind!=='const'){
    const specific=overrides[url]?.[original]??overrides[file]?.[original]
    const owner=/^(?:class inductive|inductive|structure|class) (\w+)\b/.exec(code)?.[1]
    if(typeof specific==='string')canonical=specific
    else if(owner&&sources[owner+'.'+short])canonical=owner+'.'+short
    else if(keyword&&sources[full])canonical=full
    else if(!resolve(original)&&spellings[original])canonical=spellings[original]
   }
   const found=local?null:resolve(canonical)
   const name=found?found[0]:keyword||canonical.startsWith('Lean.Parser.')?token:canonical
   const data=found?{...found[1]}:noteFor(token,keyword)
   const binder=bindings.get(start)
   const isHead=kind==='const'&&full.includes('Reading.')||
    kind==='manual'&&/(?:^|\s)(?:theorem|def|lemma|inductive|abbrev|structure|class)\s+$/.test(code.slice(0,start))
   const indexed=found&&found[0]!==current&&found[1].source!==url
   const target=found?data.source:local?(binder!=null?file+'#L'+binder:null):
    isHead?line(start):sources[canonical]
   if(sig)data.signature=local?token+' : '+sig:sig.replace(/\bReading\./g,'')
   if(target&&!found&&!data.signature&&!local){
    data.code=signatures[canonical]||(isHead?lines[code.slice(0,start).split('\n').length-1].trim():'')
   }
   if(local&&binder!=null&&!data.signature)data.signature=lines[binder-baseLine]?.trim()||binderLines.get(binder)||'Declared on line '+binder+'.'
   data.local=local
   if(!target){
    // The optional index may still be in flight. Keep the text readable
    // without making a false promise about an unknown destination.
    if(!data.signature&&!data.hint)return document.createTextNode(text)
    const label=document.createElement('span')
    label.className=data.keyword?'lean-keyword':'lean-type'
    label.textContent=text
    label.tabIndex=0
    bindPreview(label,name,data)
    return label
   }
   if(!indexed)return externalSource(text,target,name,data)
   const el=document.createElement('a')
   el.textContent=text
   el.className='lean-name'
   el.href=target
   el.target='_blank'
   el.rel='noopener'
   el.dataset.symbol=name
   bindPreview(el,name,data)
   el.addEventListener('click',e=>{
    e.stopPropagation()
    hide()
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
    e.preventDefault()
    const pair=el.closest('[data-word]')
    if(!current&&pair)phrase(base.item,Number(pair.dataset.word))
    stack.push({current,modified:currentPassage().modified,frame:frame.scrollTop,
     reader:reader.scrollTop,position:[...view.querySelectorAll('a')].indexOf(el)})
    show(name)
    back.focus({preventScroll:true})
   })
   return el
  }
  return function draw(text,box,offset){
   let cursor=offset
   const limit=offset+text.length
   for(const run of runs){
    const start=Math.max(offset,run[0]),end=Math.min(limit,run[1])
    if(start>=end)continue
    if(start>cursor)box.append(code.slice(cursor,start))
    box.append(makeLink(run,code.slice(start,end)))
    cursor=end
   }
   if(cursor<limit)box.append(code.slice(cursor,limit))
  }
 }
 function open(item,at){
  hide()
  base={item,at}
  stack=[]
  current=null
  buttons.hidden=hint.hidden=false
  back.hidden=true
  heading.textContent=item.title
 }
 function show(name){
  hide()
  current=name
  const entry=symbols[name]
  sourceLink(entry.source)
  heading.textContent=name
  hint.textContent=entry.hint||''
  hint.hidden=!entry.hint
  buttons.hidden=true
  back.hidden=false
  back.textContent='← Back to '+(stack.at(-1).current||(base.item.backTitle||base.item.title))
  loadRecord(entry.source,entry.code)
  guide.hidden=!view.querySelector('a')
  reader.scrollTop=frame.scrollTop=0
 }
 function restore(){
  hide()
  const last=stack.pop()
  if(!last)return
  if(last.current)show(last.current)
  else section(base.item,base.at)
  currentPassage().modified=last.modified
  updateReading()
  const target=view.querySelectorAll('a')[last.position]||frame
  target.focus({preventScroll:true})
  reader.scrollTop=last.reader
  frame.scrollTop=last.frame
  hide()
 }
 back.onclick=restore
 document.addEventListener('keydown',e=>{
  if(e.key!=='Escape'||get('live-lean').hasAttribute('open')||drawer.hidden||drawer.querySelector('.margin-reference:not([hidden])')||document.querySelector('dialog[open]'))return
  if(!tip.hidden||pending){hide();e.preventDefault();e.stopImmediatePropagation()}
  else if(selected){clearSelection(true);e.preventDefault();e.stopImmediatePropagation()}
  else if(stack.length){restore();e.preventDefault();e.stopImmediatePropagation()}
 },true)
 return {drawPassage,open,hide,clearSelection,resumeHover,modifier,sourceLink,sources,signatures,spellings,scope,overrides}
}

// A citation opens beside its passage. The text stays available as the reader follows the code.
;(()=>{
if(!document.getElementById("lean-margin"))return
const $=id=>document.getElementById(id)
const drawer=$('lean-margin'),reader=drawer.querySelector('.margin-body')
const buttons=$('lean-sections'),frame=$('lean-text'),view=frame.querySelector('code')
const link=$('lean-original'),closer=$('close-lean')
const live=$('live-lean'), launch=$('launch-lean')
// A side panel on wide displays, a bottom panel on narrow displays.
const handle=$('lean-handle')
const compact=matchMedia('(max-width:760px)')
const preferredSize={}
function sizePanel(px,manual=true){
 const vertical=!compact.matches
 const span=vertical?innerWidth:innerHeight
 const min=vertical?350:Math.min(300,Math.round(span*.5))
 const max=vertical?span-380:Math.floor(span*.94)
 const value=Math.max(min,Math.min(max,px))
 const orientation=vertical?'vertical':'horizontal'
 if(manual)preferredSize[orientation]=value/span
 handle.setAttribute('aria-orientation',orientation)
 handle.setAttribute('aria-valuemin',min)
 handle.setAttribute('aria-valuemax',max)
 handle.setAttribute('aria-valuenow',Math.round(value))
 handle.setAttribute('aria-valuetext',Math.round(value*100/span)+'%')
 document.body.style.setProperty(vertical?'--lean-width':'--lean-height-mobile',value+'px')
}
function resizePanel(){
 const vertical=!compact.matches
 const preferred=preferredSize[vertical?'vertical':'horizontal']
 const initial=vertical?Math.min(600,innerWidth*.42):innerHeight*.69
 sizePanel(preferred?preferred*(vertical?innerWidth:innerHeight):initial,false)
}
window.addEventListener('resize',resizePanel)
resizePanel()
handle.onpointerdown=e=>{
 if(e.button!==0)return
 handle.setPointerCapture(e.pointerId)
 drawer.classList.add('sizing')
}
handle.onpointermove=e=>{
 if(handle.hasPointerCapture(e.pointerId))sizePanel(compact.matches?innerHeight-e.clientY:innerWidth-e.clientX)
}
handle.onlostpointercapture=()=>drawer.classList.remove('sizing')
handle.onkeydown=e=>{
 const horizontal=compact.matches
 const change=horizontal?{ArrowUp:24,ArrowDown:-24}:{ArrowLeft:24,ArrowRight:-24}
 const current=horizontal?drawer.offsetHeight:drawer.offsetWidth
 if(e.key==='Home')sizePanel(0)
 else if(e.key==='End')sizePanel(Infinity)
 else if(Object.hasOwn(change,e.key))sizePanel(current+change[e.key])
 else return
 e.preventDefault()
}

// Reading never needs a server. The same saved inputs power the optional live copy.
const receipt=$('lean-availability'),experiment=$('try-assumption'),statusRow=$('check-row')
const readings=Object.assign(Object.create(null),inlineReadings)
let passage=null,loadingAnnotations=false,loadingIndex=false
function showCode(){
 browser.hide()
 browser.clearSelection()
 const {url,body,item,at,modified}=passage
 const variant=variants[url]
 const code=modified?body.replace(variant.original,()=>variant.replacement):body
 const row=modified?readings[variant.key]:body===extracts[url]?readings[url]:null
 const draw=browser.drawPassage(code,row?.tokens)
 view.replaceChildren()
 if(modified){
  const mark=document.createElement('mark'),i=body.indexOf(variant.original)
  draw(code.slice(0,i),view,0)
  draw(variant.replacement,mark,i)
  view.append(mark)
  draw(code.slice(i+mark.textContent.length),view,i+mark.textContent.length)
 }else if(item)paint(body,item,at,draw)
 else draw(body,view,0)
 frame.classList.toggle('changed',modified)
 $('lean-guide').hidden=!view.querySelector('a')
}
function loadRecord(url,body,item=null,at=0){
 passage={url,body,item,at,modified:false,hint:$('lean-hint').textContent}
 updateReading()
 if(annotationsUrl&&liveContexts[url]&&!readings[url]&&!loadingAnnotations){
  loadingAnnotations=true
  const script=document.createElement('script')
  script.src=annotationsUrl
  script.onload=()=>{
   loadingAnnotations=false
   Object.assign(readings,script.readings)
   script.remove()
   if(active){updateReading();requestAnimationFrame(browser.resumeHover)}
  }
  script.onerror=()=>{loadingAnnotations=false;script.remove()}
  document.head.append(script)
 }
}
function updateReading(){
 const {url,body,modified}=passage
 const row=body===extracts[url]?readings[url]:null
 // No check mark for a matching name, an unverified source or a failed load.
 const verified=row&&row.errors.length===0
 showCode()
 const variant=variants[url]
 experiment.hidden=!(verified&&variant&&readings[variant.key]&&passage.item)
 experiment.textContent=modified?(variant.restore||'Restore original'):(variant?.label||'Try a change')
 const canEdit=verified||(!liveContexts[url]&&exercise())
 launch.hidden=!canEdit||typeof live.open!=='function'
 launch.textContent=verified?'Edit in Live Lean':'Live example'
 launch.title=verified?'Edit these lines and their setup on live.lean-lang.org':'Try a separate exercise with Live Lean'
 receipt.textContent=verified?'✓ Checked · Lean '+leanVersion:
  url.startsWith('local:')?'Pasted Lean · Unchecked':'Source excerpt'
 statusRow.className=modified?'failed':verified?'verified':'excerpt'
 receipt.title=verified?'Recorded with Mathlib at the pinned revision. Live Lean uses its own release.':'No independent check available here.'
 if(modified){
  $('lean-hint').textContent=variant.hint||''
  receipt.textContent=variant.message||'Lean rejected this change'
  receipt.title=readings[variant.key].errors[0]
 }
}
experiment.onclick=()=>{
 browser.hide()
 passage.modified=!passage.modified
 active.querySelectorAll('.linked').forEach(e=>e.classList.remove('linked'))
 $('lean-hint').textContent=passage.hint
 updateReading()
}
function exercise(){
 const symbol=$('lean-back').hidden?null:$('lean-heading').textContent
 return liveExample(active.dataset.lean,symbol,passage.url)
}
function editorOptions(){
 const {url,body,modified}=passage
 const preview=view.textContent,context=liveContexts[url]
 if(context&&body===extracts[url]&&readings[url]?.errors.length===0){
  const note=modified?variants[url].prompt:context.prompt
  return {preview,code:context.before+preview+context.after,
          note:note||'Edit this passage. Lean checks your copy using the server’s Mathlib release.'}
 }
 const code=exercise()
 return typeof code==='string'?{code,note:passage.item?.exampleNote||'Editable exercise in Live Lean.'}:code
}
function loadSourceIndex(){
 if(!indexUrl||loadingIndex||Object.keys(declarations.symbols).length)return
 loadingIndex=true
 const script=document.createElement('script')
 script.src=indexUrl
 script.onload=()=>{
  loadingIndex=false
  if(!script.definitions)return
  Object.assign(declarations.symbols,script.definitions.symbols)
  Object.assign(declarations.aliases,script.definitions.aliases)
  Object.assign(browser.sources,script.definitions.locations)
  Object.assign(browser.scope,script.definitions.bindings)
  Object.assign(browser.spellings,script.definitions.spellings)
  Object.assign(browser.signatures,script.definitions.signatures)
  Object.assign(browser.overrides,script.definitions.overrides)
  if(active&&passage){showCode();requestAnimationFrame(browser.resumeHover)}
  script.remove()
 }
 script.onerror=()=>{loadingIndex=false;script.remove()}
 document.head.append(script)
}
function startLive(){
 if(!active||launch.hidden){loadSourceIndex();return}
 if(navigator.onLine===false){
  loadSourceIndex()
  launch.textContent='Offline · Retry'
  return
 }
 browser.hide()
 live.open(editorOptions())
}
launch.onclick=startLive
live.addEventListener('lean-open',()=>{reader.inert=true;drawer.classList.add('has-editor');launch.setAttribute('aria-expanded','true')})
live.addEventListener('lean-close',()=>{
 reader.inert=false
 launch.setAttribute('aria-expanded','false')
 if(!active||changing)return
 loadSourceIndex()
 launch.focus({preventScroll:true})
})
let changing=false
function suspendLive(){
 changing=true
 live.close?.()
 changing=false
}
let active=null,word=-1,origin=null,openingScroll=null,reference=null
const openers=[...document.querySelectorAll('[data-open-lean]')]
function updateOpeners(){
 for(const button of openers){
  const opened=!reference&&button.bound===active
  button.setAttribute('aria-expanded',String(opened))
  button.querySelector('span').textContent=opened?'Close Lean':'View in Lean'
 }
}
const browser=declarationReader({drawer,reader,frame,view,link,buttons,phrase,section,loadRecord,updateReading,currentPassage:()=>passage})
$('lean-guide').querySelector('.lean-modifier').textContent=browser.modifier
// The cursor follows the actual destination. Ordinary clicks stay in the margin.
function directSource(e){
 if(!drawer.hidden)drawer.classList.toggle('direct-source',e.ctrlKey||e.metaKey)
}
document.addEventListener('keydown',directSource)
document.addEventListener('keyup',directSource)
frame.addEventListener('pointerenter',directSource)
window.addEventListener('blur',()=>drawer.classList.remove('direct-source'))
function phrase(item,index){
 word=index
 $('lean-hint').textContent=item.gloss[index][1]
 const spans=[...active.querySelectorAll('[data-word]')]
 for(const e of spans)e.classList.toggle('linked',Number(e.dataset.word)===index||(item.relatedWords?.[index]||[]).includes(Number(e.dataset.word)))
 for(const b of view.querySelectorAll('[data-word]'))b.classList.toggle('matched',Number(b.dataset.word)===index)
}
function paint(code,item,at,draw){
 view.replaceChildren()
 const matches=[]
 for(const [i,[t,,page=0]] of (item.gloss||[]).entries()){
  if(page!==at)continue
  const start=item.glossOffsets?.[i]??code.indexOf(t)
  if(start>=0&&code.startsWith(t,start))matches.push({i,t,start})
 }
 if(at===0&&item.focus){
  const start=code.indexOf(item.focus)
  if(start>=0)matches.push({i:-1,t:item.focus,start})
 }
 let pos=0
 for(const {i,t,start} of matches.sort((a,b)=>a.start-b.start)){
  if(start<pos)continue
  draw(code.slice(pos,start),view,pos)
  const b=document.createElement(i===-1?'mark':'span')
  draw(t,b,start)
  if(i!==-1){
   b.dataset.word=i
   b.onclick=()=>phrase(item,i)
   if(!b.querySelector('a,.lean-type,.lean-keyword')){
    b.tabIndex=0
    b.setAttribute('role','button')
    b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();phrase(item,i)}}
   }
  }
  view.append(b)
  pos=start+t.length
 }
 draw(code.slice(pos),view,pos)
 $('lean-guide').hidden=!view.querySelector('a')
 if(word>=0&&matches.some(m=>m.i===word))phrase(item,word)
}
function section(item,at){
 suspendLive()
 browser.open(item,at)
 const [label,url]=item.sections[at]
 browser.sourceLink(url)
 $('lean-hint').textContent=item.notes?.[label]||item.hint||''
 active.querySelectorAll('.linked').forEach(e=>e.classList.remove('linked'))
 loadRecord(url,extracts[url],item,at)
 frame.scrollTop=0
 for(const [n,b] of Array.from(buttons.children).entries())b.setAttribute('aria-pressed',String(n===at))
}
// Keep the clicked line in view when the margin takes space from the article.
function reveal(trigger,targetY,start,focus,toggle=null){
 const wasOpen=!drawer.hidden
 drawer.hidden=false
 drawer.inert=false
 document.body.classList.add('with-lean')
 const bounds=drawer.getBoundingClientRect()
 const limit=bounds.left<4?bounds.top:innerHeight
 const pos=trigger.getBoundingClientRect()
 const bottom=bounds.left<4&&toggle?Math.max(pos.bottom,toggle.getBoundingClientRect().bottom):pos.bottom
 const desired=Math.max(12,Math.min(targetY,limit-(bottom-pos.top)-12))
 if(start<3&&pos.bottom<=limit-12&&bounds.left>4)window.scrollTo({top:0,behavior:'instant'})
 else if(window.scrollY>1||bottom>limit-12||pos.top<0)window.scrollBy({top:pos.top-desired,behavior:'instant'})
 if(!wasOpen)openingScroll={start,end:window.scrollY}
 focus.focus({preventScroll:true})
}
// An article can lend its own reference view to the margin. Leave the mounted
// Lean view, its definition stack and any live editor untouched underneath.
const leanLabel=drawer.getAttribute('aria-label')
const resizeLabel=handle.getAttribute('aria-label')
function leaveReference(){
 if(!reference)return
 reference.trigger.setAttribute('aria-expanded','false')
 reference.note.hidden=true
 reference=null
 drawer.setAttribute('aria-label',leanLabel)
 handle.setAttribute('aria-label',resizeLabel)
 if(active)active.setAttribute('aria-expanded','true')
 updateOpeners()
}
function backFromReference(){
 if(!active){close();return}
 leaveReference()
 closer.focus({preventScroll:true})
}
drawer.showReference=(trigger,note)=>{
 if(reference?.trigger===trigger){backFromReference();return}
 const top=trigger.getBoundingClientRect().top,start=window.scrollY
 browser.hide()
 reference?.trigger.setAttribute('aria-expanded','false')
 if(reference&&reference.note!==note)reference.note.hidden=true
 reference={trigger,note}
 trigger.setAttribute('aria-expanded','true')
 active?.setAttribute('aria-expanded','false')
 updateOpeners()
 const back=note.querySelector('[data-back-lean]'),exit=note.querySelector('[data-close-margin]')
 back.hidden=!active
 back.onclick=backFromReference
 exit.onclick=()=>close()
 drawer.setAttribute('aria-label',trigger.getAttribute('aria-label')||'Reference')
 handle.setAttribute('aria-label','Resize reference panel')
 note.hidden=false
 note.scrollTop=0
 reveal(trigger,top,start,exit)
}
function close(returnFocus=true){
 if(!active&&!reference)return
 const src=reference?.trigger||active,focus=reference?.trigger||origin||active
 leaveReference()
 suspendLive()
 const top=src.getBoundingClientRect().top,atTop=window.scrollY<3
 const reset=openingScroll&&Math.abs(window.scrollY-openingScroll.end)<2
 active?.setAttribute('aria-expanded','false')
 active?.querySelectorAll('.linked').forEach(e=>e.classList.remove('linked'))
 active=null
 updateOpeners()
 browser.hide()
 browser.clearSelection()
 drawer.classList.remove('direct-source')
 drawer.inert=true
 drawer.hidden=true
 document.body.classList.remove('with-lean')
 if(returnFocus)focus.focus({preventScroll:true})
 origin=null
 if(reset)window.scrollTo({top:openingScroll.start,behavior:'instant'})
 else if(atTop)window.scrollTo({top:0,behavior:'instant'})
 else if(top>=0&&top<innerHeight)window.scrollBy({top:src.getBoundingClientRect().top-top,behavior:'instant'})
}
function display(trigger,index=-1,from=trigger){
 if(reference&&trigger===active&&index<0){backFromReference();return}
 leaveReference()
 if(active===trigger&&index<0){close();return}
 const item=folios[trigger.dataset.lean]
 if(!item)return
 word=index
 const page=item.gloss?.[word]?.[2]??0
 if(active===trigger){
  section(item,page)
  loadSourceIndex()
  reader.scrollTop=0
  return
 }
 const targetY=trigger.getBoundingClientRect().top,start=window.scrollY
 active?.setAttribute('aria-expanded','false')
 active?.querySelectorAll('.linked').forEach(e=>e.classList.remove('linked'))
 active=trigger
 origin=from
 updateOpeners()
 active.setAttribute('aria-expanded','true')
 drawer.classList.toggle('parallel',Boolean(item.relatedWords))
 $('lean-heading').textContent=item.title
 $('lean-hint').textContent=item.hint
 buttons.replaceChildren()
 if(item.sections.length>1)item.sections.forEach(([label],i)=>{
   const b=document.createElement('button')
   b.type='button'
   b.textContent=label
   b.onclick=()=>section(item,i)
   buttons.append(b)
 })
 section(item,page)
 loadSourceIndex()
 reader.scrollTop=0
 reveal(trigger,targetY,start,closer,openers.find(b=>b.bound===trigger))
}
function keyPhrase(el){
 return active===el?-1:folios[el.dataset.lean]?.defaultWord??Number(el.querySelector('.ink-link [data-word]')?.dataset.word??-1)
}
for(const b of openers){
 b.bound=(b.closest('[data-lean-scope]')||document).querySelector('[data-lean="'+b.dataset.openLean+'"]')
 if(b.bound)b.onclick=()=>display(b.bound,keyPhrase(b.bound),b)
}
for(const el of document.querySelectorAll('[data-lean]')){
 el.addEventListener('click',e=>{
  if(e.target.closest('a')||window.getSelection()?.type==='Range')return
  display(el,Number(e.target.closest('[data-word]')?.dataset.word??-1))
 })
 el.addEventListener('keydown',e=>{
  if(e.key==='Enter'||e.key===' '){e.preventDefault();display(el,keyPhrase(el))}
 })
}
// A shared link can open a local, indexed passage. It never launches Live Lean.
const requested=new URLSearchParams(location.search).get('lean')
if(requested)window.addEventListener('load',()=>requestAnimationFrame(()=>{
 const scope=document.getElementById(location.hash.slice(1))||document
 const target=[...scope.querySelectorAll('[data-lean]')].find(el=>el.dataset.lean===requested)
 if(active||reference||!target||!target.getClientRects().length)return
 target.scrollIntoView({block:'center',behavior:'instant'})
 display(target,keyPhrase(target),target)
}),{once:true})
window.addEventListener('hashchange',()=>{
 const source=reference?.trigger||active
 if(source&&!source.getClientRects().length)close(false)
})
closer.onclick=()=>close()
document.addEventListener('keydown',e=>{
 if(e.key!=='Escape'||(!active&&!reference)||document.querySelector('dialog[open]'))return
 e.preventDefault()
 if(reference)backFromReference()
 else if(live.hasAttribute('open'))live.close()
 else close()
})
document.addEventListener('click',e=>{
 if((active||reference)&&e.target.closest('a[href^="#"]'))close(false)
})
})()

})();
