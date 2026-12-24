# CFSG-story · Sources and checks

## Who contributed?

[Axiom’s announcement](https://axiommath.ai/research/the-enormous-theorem-formalized/) and [project page](https://cfsg.axiommath.ai/) identify Dean Cureton, Vasily Ilin, Bhavik Mehta and Niels Voss as core contributors. Both Cureton and Mehta are credited for mathematics and engineering. Ilin and Voss are credited for engineering.

The [history](dist/history.html#axiom) names all four. The [credit section](dist/references.html#contributors) gives all 31 authors by role, including Letong Hong as principal investigator and Ken Ono as a mathematical contributor and founding mathematician. It distinguishes the three maintainers and all six mathematical advisers in the [pinned record](https://github.com/AxiomMath/CFSG/blob/b74053fde8c09f763d5537cedc5270ef8a8676b0/formalization.yaml). The announcement names three external advisers. The record acknowledges a wider set of six people for mathematical advice.

The following distinctions matter when reading the historical record.

- **Earlier work.** The credit section distinguishes the original classification, the later books, the formal statement, the proof and earlier formalizations. It acknowledges Tau Ceti, Mathlib, Qiuzhen-CFSG, BrauerInduction, odd-order, GAP and the [ATLAS team](https://brauer.maths.qmul.ac.uk/Atlas/). The source notices cover the Tau Ceti statement and Aaron Anderson’s simplicity definition at their own file URLs.
- **The small Witt design.** [Beth, Jungnickel and Lenz](https://doi.org/10.1017/CBO9780511549533.004) credit independent constructions by Robert Carmichael and Ernst Witt. The article distinguishes their work from Émile Mathieu’s discovery of the group.
- **Hall–Paige.** The revised account follows [Bray, Cai, Cameron, Spiga and Zhang, §2](https://arxiv.org/pdf/1811.12671#page=4). It separates Stewart Wilcox’s reduction and Lie type cases, Anthony Evans’s cases, and John Bray’s announcement for J₄ from the five-author publication of the details.
- **When was the classification finished?** The history describes the prevailing view in the early 1980s and the incomplete quasithin case separately. [Michael Aschbacher’s account in the Notices](https://www.math.unipd.it/~tonolo/didattica/Algebra%2B2/aschbacher.pdf) describes the gap and the work with Stephen Smith. The [authors’ preface](https://homepages.math.uic.edu/~smiths/papers/quasithin/quasithin.pdf#page=10) credits John Thompson and the Florida seminar. The later issue with John Walter’s argument is distinct. [Axiom’s preprint, Theorem 1.7 and Remark 9.5](https://hexagonmath.org/pdf/2610.00575v1) gives the counterexample, the route using Ronald Solomon’s theory and the shortcut using Richard Foote’s work.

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

The reader highlights one passage at a time. [Rey and colleagues](https://doi.org/10.1007/s10648-018-9456-4) and [Schneider and colleagues](https://doi.org/10.1016/j.edurev.2017.11.001) studied segmentation and signaling in multimedia learning. Their findings informed this design. No study has tested the educational effect of this site.

## What the checks establish

| Check | Evidence and limits |
| --- | --- |
| [Site and citations](check.py) | Four chapters, 75 cited entries and local assets and anchors. An external publisher can move a document or restrict automated access. |
| [Source audit](audit.py) | 120 saved ranges from 50 pinned files, including material for the index. Eleven paired readings contain 34 phrase pairs. Matching the text and counting pairs cannot establish that an English explanation is accurate. |
| [Mathematical examples and credit](review.py) | The finite computations check the five cubes, half-turns, seven-point action and eleven-point design. Credit checks compare 31 authors’ roles, six advisers, three maintainers and 30 source notices against the selected records. The history is selective. |
| [Lean checks](proofs/build.py) | The reader displays 88 distinct excerpts. Lean checked 41 with recorded Mathlib setups. The other 47 retain source links. The altered cyclic example must fail for the expected reason. This project has not independently compiled the full CFSG corpus. |
| [Navigation](bench/links.cjs) | The index includes 160 local definitions and 619 external targets, including 352 generated from Lean declaration ranges. The source audit compares previews to the cited lines in 213 files. Contextual links also rely on reviewed mappings. A correct target line alone cannot prove that a particular occurrence resolves to that name. |

See [the build guide](DEVELOPMENT.md) for the commands and [the bibliography](dist/references.html) for editions, illustrations, attribution and the limits of the teaching research.
