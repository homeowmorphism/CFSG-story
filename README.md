# CFSG-story

A historical telling of the classification of finite simple groups in both classical mathematics and Lean, wielding the old and the new.

**[Read CFSG-story](https://homeowmorphism.com/CFSG-story/)** · [The four classes](https://homeowmorphism.com/CFSG-story/#groups) · [History](https://homeowmorphism.com/CFSG-story/history.html) · [The proof](https://homeowmorphism.com/CFSG-story/map.html) · [References](https://homeowmorphism.com/CFSG-story/references.html)

**[Try the Lean reader](https://homeowmorphism.com/CFSG-story/?lean=cyclic#cyclic)** · **[Get the reusable toolkit](https://github.com/homeowmorphism/lean-reader-toolkit#readme)**

CFSG-story is the working demo for the [Lean Reader Toolkit](https://github.com/homeowmorphism/lean-reader-toolkit). Follow *prime order* from a sentence into Axiom’s proof, hover over `IsSimpleGroup`, then follow `H.Normal` into Mathlib. Choose **Live example** from the original passage to test a change in Lean. The [reader](https://github.com/homeowmorphism/lean-reader-toolkit/tree/main/lean_reader), [editor component](https://github.com/homeowmorphism/lean-reader-toolkit/tree/main/live) and [integration guide](https://github.com/homeowmorphism/lean-reader-toolkit/blob/main/GUIDE.md) are together in one repository.

[![The classification theorem and an engraved icosahedron with 60 rotations.](docs/images/cover.jpg)](https://homeowmorphism.com/CFSG-story/)

A clock with 60 ticks and an icosahedron both give us 60 moves. On the clock, the 30 even shifts form a normal subgroup. The rotation group of the icosahedron has no proper nontrivial normal subgroup. [What makes a group simple?](https://homeowmorphism.com/CFSG-story/#meaning)

## Four ways to meet a simple group

[![Four unnumbered illustrations link to worked examples.](docs/images/groups.jpg)](https://homeowmorphism.com/CFSG-story/#groups)

Select a screenshot to try the example. The first two drawings are Cayley graphs. The others show smaller sets of points on which the groups act.

| [Cyclic groups](https://homeowmorphism.com/CFSG-story/#cyclic) | [Alternating groups](https://homeowmorphism.com/CFSG-story/#alternating) |
| --- | --- |
| [![A walk on six positions.](docs/images/cyclic.jpg)](https://homeowmorphism.com/CFSG-story/#cyclic) | [![Sixty permutations in the Cayley graph of A₅.](docs/images/alternating.jpg)](https://homeowmorphism.com/CFSG-story/#alternating) |
| Step by two on six positions. Try it again on seven. | Follow two moves through all 60 even permutations of five letters. |
| **[Groups of Lie type](https://homeowmorphism.com/CFSG-story/#lie)** | **[Sporadic groups](https://homeowmorphism.com/CFSG-story/#sporadic)** |
| [![The seven points of the Fano plane.](docs/images/lie.jpg)](https://homeowmorphism.com/CFSG-story/#lie) | [![The design on eleven points preserved by M₁₁.](docs/images/sporadic.jpg)](https://homeowmorphism.com/CFSG-story/#sporadic) |
| Choose two points. Which third point lies on their line? | Choose four points. Which fifth point completes their block? |

### How to read the Cayley graph of A₅

Each vertex is a permutation in [disjoint cycle notation](https://www.math.clemson.edu/~macaule/classes/f18_math8510/slides/f18_math8510_lecture-groups-02_h.pdf#page=2). The identity `e` fixes all five letters. The highlighted cycle **(1 5 2)** sends 1 → 5 → 2 → 1 and fixes 3 and 4. On narrow screens, select a vertex to read its cycle or choose **All 60 labels** to pan around the fully labelled graph.

An edge multiplies the current permutation on the right. Apply the rightmost permutation first.

| Start at (1 5 2) | Multiply on the right by | Result |
| --- | --- | --- |
| Solid arrow | (1 2 3 4 5) | (2 3 4) |
| Dashed edge | (1 2)(3 4) | (2 5)(3 4) |

[Try both products](https://homeowmorphism.com/CFSG-story/#alternating) · [See the calculation](dist/models.js) · [Check every vertex](check.js)

## From a letter to Lean

In his last letter, Évariste Galois singled out three primes. [Read the manuscript](https://homeowmorphism.com/CFSG-story/history.html#letter) alongside the modern theorem and select matching phrases.

![Galois’s manuscript beside an English and Lean comparison of the three primes.](docs/images/letter.jpg)

Choose **View in Lean** on the opening theorem. Selecting *is isomorphic to* highlights the corresponding statement in Lean. Hover over a linked name to preview it, follow it to its declaration, or open the cited lines on GitHub.

![The phrase is isomorphic to highlighted beside the Lean statement.](docs/images/lean.jpg)

The reader contains 73 linked passages and 160 indexed declarations. The optional live editor runs a separate Mathlib exercise on a remote server. The atlas does not compile the classification proof in your browser.

| [How the proof works](https://homeowmorphism.com/CFSG-story/map.html#graph) | [Sources and editions](https://homeowmorphism.com/CFSG-story/references.html) |
| --- | --- |
| [![Five disjoint triangles of commuting half-turns.](docs/images/proof.jpg)](https://homeowmorphism.com/CFSG-story/map.html#graph) | [![Bibliography with links to mathematical sources, people and files.](docs/images/references.jpg)](https://homeowmorphism.com/CFSG-story/references.html) |
| Why do the fifteen half-turns split into five triangles? | Follow 75 references, contributor credits and source revisions. |

## Run and verify

Open `dist/index.html` directly from a clone, or serve the finished pages locally.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Visit [localhost](http://127.0.0.1:8000/). The site is self-contained except for external sources and live exercises. [Development notes](DEVELOPMENT.md) cover the build, tests and research behind the exposition.

- [Page index](Atlas-index.md) · [Accuracy and credit audit](Accuracy-and-credit-audit.md) · [Decisions and work log](TODO.md)

The [public website](https://homeowmorphism.com/CFSG-story/) works without GitHub access. Both the story and the [toolkit](https://github.com/homeowmorphism/lean-reader-toolkit) are private repositories. This project includes the reader and editor files needed to build the site from one clone.
