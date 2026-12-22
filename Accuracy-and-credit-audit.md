# CFSG-story · Credit and accuracy review

22 December 2026 · [CFSG-story](https://finite-simple-groups-atlas.cork16robust.chatgpt.site/#groups) · Site source `1870be4` · [Private component](https://github.com/homeowmorphism/lean-reader-toolkit/tree/e566a2e)

## What the audit found

**The core contributor list was incomplete.** The previous history named the people responsible for maintenance. That left out Bhavik Mehta. [Axiom’s announcement](https://axiommath.ai/research/the-enormous-theorem-formalized/) and [project page](https://cfsg.axiommath.ai/) identify Dean Cureton, Vasily Ilin, Bhavik Mehta and Niels Voss as core contributors. Both Cureton and Mehta are credited for mathematics and engineering. Ilin and Voss are credited for engineering.

The corrected [history](https://finite-simple-groups-atlas.cork16robust.chatgpt.site/history.html#axiom) names all four. The [credit section](https://finite-simple-groups-atlas.cork16robust.chatgpt.site/references.html#contributors) gives all 31 authors by role, including Letong Hong as principal investigator and Ken Ono as a mathematical contributor and founding mathematician. It distinguishes the three maintainers and all six mathematical advisers in the [pinned record](https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/formalization.yaml). The announcement names three external advisers. The record acknowledges a wider set of six people for mathematical advice.

Other corrections and additions follow.

- **Earlier work.** The credit section distinguishes the original classification, the later books, the formal statement, the proof and earlier formalizations. It acknowledges Tau Ceti, Mathlib, Qiuzhen-CFSG, BrauerInduction, odd-order, GAP and the [ATLAS team](https://brauer.maths.qmul.ac.uk/Atlas/). The source notices now also cover the Tau Ceti statement and Aaron Anderson’s simplicity definition at their own file URLs. The text already credited both.
- **The small Witt design.** [Beth, Jungnickel and Lenz](https://doi.org/10.1017/CBO9780511549533.004) credit independent constructions by Robert Carmichael and Ernst Witt. The article distinguishes their work from Émile Mathieu’s discovery of the group.
- **Hall–Paige.** The revised account follows [Bray, Cai, Cameron, Spiga and Zhang, §2](https://arxiv.org/pdf/1811.12671#page=4). It separates Stewart Wilcox’s reduction and Lie type cases, Anthony Evans’s cases, and John Bray’s announcement for J₄ from the five-author publication of the details.
- **When was the classification finished?** The history now describes the prevailing view in the early 1980s and the incomplete quasithin case separately. [Michael Aschbacher’s account in the Notices](https://www.math.unipd.it/~tonolo/didattica/Algebra%2B2/aschbacher.pdf) describes the gap and the work with Stephen Smith. The [authors’ preface](https://homepages.math.uic.edu/~smiths/papers/quasithin/quasithin.pdf#page=10) credits John Thompson and the Florida seminar. The later issue with John Walter’s argument is distinct. [Axiom’s preprint, Theorem 1.7 and Remark 9.5](https://hexagonmath.org/pdf/2610.00575v1) gives the counterexample, the route using Ronald Solomon’s theory and the shortcut using Richard Foote’s work.

## Where a plausible explanation could go wrong

| Question | What was checked |
|---|---|
| Are the four headings disjoint? | A₅ is also PSL₂(4) and PSL₂(5). The list need not give a unique name. A₃ is cyclic of order three. The uninterrupted nonabelian series starts at five. The atlas includes the Tits group with Lie type and states the convention. |
| Why compare six and seven? | The walk on six points alone only shows that a particular step fails to generate. On seven points the proof uses Lagrange’s theorem for **every** subgroup. The exercise follows [Judson, §4.1](https://www.math.colostate.edu/~pries/467/Judson12.pdf#page=70). The Lean link for counting residues now opens the cardinality theorem first. |
| Does counting 60 rotations prove the isomorphism? | Equal orders alone do not suffice. The geometric check follows [Artin’s lectures, notes by Lin](https://web.stanford.edu/~lindrew/18.701.pdf#page=49). It builds the five cubes, applies each rotation to the five sets of corners, and recovers all 60 even permutations. This uses numerical coordinates. The simplicity argument follows [Harris’s lecture](https://www.math.columbia.edu/~harris/website/content/2-courses1/8-mathematics-gu4041-spring-2020-alternative/simplicity-of-a5.pdf#page=26). |
| Does every dot denote an element? | Only in the Cayley graphs. The [Fano plane](https://sporadic.stanford.edu/bump/group/gr1_10.html) has seven points and 168 symmetries. The [Mathieu design](https://hansc.win.tue.nl/mathieu.pdf#page=15) has eleven points and 7,920 symmetries. |
| What exactly did Lean establish? | The [Tau Ceti statement](https://github.com/TauCetiProject/TauCeti/blob/d91980bdc255e6e50506be147ad9bcb88eb9fcc0/TauCeti/GroupTheory/SpecificGroups/CFSG/Classification.lean#L52-L56) asserts existence of a match. Simplicity of the constructions is separate. The [Galois application](https://github.com/AxiomMath/CFSG-applications/blob/15cab20add0a9f7ebe69fa8907e8b8f20267049f/unconditional/CFSGOutsideClean/GaloisMinimalDegree.lean#L16-L32) separates the prime-power equivalence from the exact-index theorem for 5, 7 and 11. A transitive action with more than one point corresponds to a proper point stabilizer. |
| What does the proof guide assume? | The [disconnected case](https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Assembly/Disconnected.lean#L65-L75) explicitly takes even order. The [reduction](https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Assembly/Reduction.lean#L58-L98) supplies it earlier. The guide identifies the recognition theorems it uses. |

## Reading and interface

The editorial models were Quanta’s [introduction to groups](https://www.quantamagazine.org/groups-underpin-modern-math-heres-how-they-work-20240906/), [account of a collaboration in group theory](https://www.quantamagazine.org/after-20-years-math-couple-solves-major-group-theory-problem-20250219/) and [discussion of classification](https://www.quantamagazine.org/why-mathematicians-like-to-classify-things-20170815/). They informed the choice to begin each example with a question a reader can investigate. Mathematical claims have their own references.

The reader now highlights one passage at a time. The full claim and revision history are available on request. [Rey and colleagues](https://doi.org/10.1007/s10648-018-9456-4) and [Schneider and colleagues](https://doi.org/10.1016/j.edurev.2017.11.001) studied segmentation and attention cues in multimedia learning. They did not test this interface. No user study of this edition has been conducted.

## Verification and limits

- All four pages passed the local file and fragment checks. All 74 bibliography entries are cited. The checks cover 678 local and external link and asset references. They do not establish that every outside URL will respond.
- The source check matched 120 ranges in 50 pinned files, 11 excerpts with 34 phrase pairs and 160 declaration destinations. The review compared 30 source notices to file headers. The phrase count and text comparisons alone cannot establish the accuracy of a translation.
- The independent computations checked all 5,040 permutations of the seven Fano points, the five commuting triangles in A₅, the 60 rotation actions and the 66 blocks and 330 four-subsets of the Mathieu design. The Mathieu check reads the zero-based permutations directly from the Lean source. The site uses a separate JavaScript implementation.
- Browser checks covered the four jumps, narrow and desktop layouts, example controls, changing the highlighted phrase, definitions, Back, source details, InfoView and returning to an edited exercise. The hosted Live Lean editor logged an “Outdated RPC session” message during the edit test. The edit survived a return to the source and the independent ZMod exercise printed a definition. The public editor depends on its server. Save any edits you want to keep.
- The [private plugin guide](https://github.com/homeowmorphism/lean-reader-toolkit/tree/main/live) shows the distinction between the cited proof and the exercise. The reader indexes selected names. The live exercise uses the server’s Mathlib project. It does not run the CFSG corpus.

The 31-author check covers this release of Axiom’s project. The history is selective and cannot be taken as a census of everyone who contributed to the classification. The review did not independently compile the entire Lean corpus or run the project comparator. The publication, review status and version distinctions are recorded in [Sources and editions](https://finite-simple-groups-atlas.cork16robust.chatgpt.site/references.html#versions).

The downloadable archive includes the test scripts and repeatable commands in its README.

## Follow-up for private edition 12

Site source `97b459b` restores the unnumbered overview illustrations and retains the detailed diagram labels. The revised comparison uses the cyclic group of 60 shifts and the rotation group of the icosahedron. The even shifts form a normal subgroup of size 30 because all shifts commute. In the rotation group, the candidate sizes obtained from conjugacy classes and divisibility are 1 and 60.

The release checks again matched all 120 source ranges against 50 cached files, reproduced 160 declaration destinations, and compared 31 author roles, six advisers, three maintainers and 30 notices with the project records. The four pages passed 688 local link and asset checks. Rebuilding the site from its archive reproduced the deployed static files byte for byte.

## Public edition 13

The [direct Lean link](https://finite-simple-groups-atlas.cork16robust.chatgpt.site/?lean=cyclic#cyclic) opens a local source passage on the existing public website. Only **Live example** starts a remote editor. The [reusable toolkit](https://github.com/homeowmorphism/lean-reader-toolkit) includes the component history. Both active GitHub repositories are private.

- Source revision `d7e6824` passed the checks for 120 source ranges and 160 declarations. The review compared 31 author roles, six advisers, three maintainers and 30 source notices. The four pages have 75 cited works.
- The graph tests decode all 60 displayed permutations independently, check both right products at every vertex, check spacing and count 20 three-cycles, 24 five-cycles, 15 double transpositions and one identity. The Fano plane displays vectors over 𝔽₂. The shear sends the three midpoints to the line with first and third coordinates equal.
- The reader tutorial uses the cyclic and alternating clauses in [Axiom’s theorem](https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/CFSG/Milestones/CFSG_classification.lean#L4636-L4641). The six Python and seven JavaScript toolkit tests passed. Lean 4.36.0 checked the clock walks and the order of the two swaps. These computations demonstrate two examples. The full classification proof was not rebuilt.
