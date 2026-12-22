# Atlas of Symmetry

A historical telling of the classification of finite simple groups in both classical mathematics and Lean, wielding the old and the new.

**[Open the atlas](https://finite-simple-groups-atlas.cork16robust.chatgpt.site/)** · [The four classes](https://finite-simple-groups-atlas.cork16robust.chatgpt.site/#groups) · [History](https://finite-simple-groups-atlas.cork16robust.chatgpt.site/history.html) · [The proof](https://finite-simple-groups-atlas.cork16robust.chatgpt.site/map.html) · [References](https://finite-simple-groups-atlas.cork16robust.chatgpt.site/references.html)

[![The classification theorem and an engraved icosahedron with 60 rotations.](docs/images/cover.jpg)](https://finite-simple-groups-atlas.cork16robust.chatgpt.site/)

A clock with 60 ticks and an icosahedron both give us 60 moves. On the clock, the 30 even shifts form a normal subgroup. The rotation group of the icosahedron has no proper nontrivial normal subgroup. [What makes a group simple?](https://finite-simple-groups-atlas.cork16robust.chatgpt.site/#meaning)

## Four ways to meet a simple group

[![Four unnumbered illustrations link to worked examples.](docs/images/groups.jpg)](https://finite-simple-groups-atlas.cork16robust.chatgpt.site/#groups)

Select a screenshot to try the example. The first two drawings are Cayley graphs. The others show smaller sets of points on which the groups act.

| [Cyclic groups](https://finite-simple-groups-atlas.cork16robust.chatgpt.site/#cyclic) | [Alternating groups](https://finite-simple-groups-atlas.cork16robust.chatgpt.site/#alternating) |
| --- | --- |
| [![A walk on six positions.](docs/images/cyclic.jpg)](https://finite-simple-groups-atlas.cork16robust.chatgpt.site/#cyclic) | [![Sixty permutations in the Cayley graph of A₅.](docs/images/alternating.jpg)](https://finite-simple-groups-atlas.cork16robust.chatgpt.site/#alternating) |
| Step by two on six positions. Try it again on seven. | Follow two moves through all 60 even permutations of five letters. |
| **[Groups of Lie type](https://finite-simple-groups-atlas.cork16robust.chatgpt.site/#lie)** | **[Sporadic groups](https://finite-simple-groups-atlas.cork16robust.chatgpt.site/#sporadic)** |
| [![The seven points of the Fano plane.](docs/images/lie.jpg)](https://finite-simple-groups-atlas.cork16robust.chatgpt.site/#lie) | [![The design on eleven points preserved by M₁₁.](docs/images/sporadic.jpg)](https://finite-simple-groups-atlas.cork16robust.chatgpt.site/#sporadic) |
| Choose two points. Which third point lies on their line? | Choose four points. Which fifth point completes their block? |

### How to read G₃ in the A₅ graph

The [drawing code](dist/models.js) assigns each of the twelve solid pentagons a letter, A through L. The subscript counts **Turn** moves from that pentagon’s chosen starting vertex. A₀ is the identity. G₃ is a local label, three turns from G₀.

The actual permutation appears below the drawing in [one-line notation](https://www.math.clemson.edu/~macaule/classes/f22_math8510/slides/math8510_slides_chapter2_h.pdf#page=23). At G₃ the digits **5 1 3 4 2** mean that 1 goes to 5, 5 to 2 and 2 back to 1. The other two letters stay fixed. In cycle notation this is **(1 5 2)**.

| Start at G₃ | Action on the five entries | Result |
| --- | --- | --- |
| **Turn** along a solid edge | Move the first entry to the end | G₄ = 1 3 4 2 5 |
| **Cross** along a dashed edge | Swap positions 1 and 2, then 3 and 4 | L₀ = 1 5 4 3 2 |

## From a letter to Lean

In his last letter, Évariste Galois singled out three primes. [Read the manuscript](https://finite-simple-groups-atlas.cork16robust.chatgpt.site/history.html#letter) alongside the modern theorem and select matching phrases.

![Galois’s manuscript beside an English and Lean comparison of the three primes.](docs/images/letter.jpg)

Choose **View in Lean** on the opening theorem. Selecting *is isomorphic to* highlights the corresponding statement in Lean. Hover over a linked name to preview it, follow it to its declaration, or open the cited lines on GitHub.

![The phrase is isomorphic to highlighted beside the Lean statement.](docs/images/lean.jpg)

The reader contains 73 linked passages and 160 indexed declarations. The optional live editor runs a separate Mathlib exercise on a remote server. The atlas does not compile the classification proof in your browser.

| [How the proof works](https://finite-simple-groups-atlas.cork16robust.chatgpt.site/map.html#graph) | [Sources and editions](https://finite-simple-groups-atlas.cork16robust.chatgpt.site/references.html) |
| --- | --- |
| [![Five disjoint triangles of commuting half-turns.](docs/images/proof.jpg)](https://finite-simple-groups-atlas.cork16robust.chatgpt.site/map.html#graph) | [![Bibliography with links to mathematical sources, people and files.](docs/images/references.jpg)](https://finite-simple-groups-atlas.cork16robust.chatgpt.site/references.html) |
| Why do the fifteen half-turns split into five triangles? | Follow 74 references, contributor credits and source revisions. |

## Run and verify

Open `dist/index.html` directly from a clone, or serve the finished pages locally.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Visit [localhost](http://127.0.0.1:8000/). The site is self-contained except for external sources and live exercises. [Development notes](DEVELOPMENT.md) cover the build, tests and research behind the exposition.

- [Page index](Atlas-index.md) · [Accuracy and credit audit](Accuracy-and-credit-audit.md) · [Decisions and work log](TODO.md)
- [Lean Reader Toolkit](https://github.com/homeowmorphism/lean-reader-toolkit) supplies the source reader, paired passages and permutation computations.
- [Lean Live Embed](https://github.com/homeowmorphism/lean-live-embed) supplies the optional editor. Both tools are bundled here so the atlas runs from a single clone.

Share the [public website](https://finite-simple-groups-atlas.cork16robust.chatgpt.site/). The three GitHub repositories require access.
