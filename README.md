# CFSG-story

A historical telling of the classification of finite simple groups in both classical mathematics and Lean, wielding the old and the new.

A clock’s second hand has 60 possible shifts. A regular icosahedron has 60 rotations. Only one of those two groups is simple. The story starts with the theorem, then lets you explore the difference for yourself.

**[Read CFSG-story](https://homeowmorphism.com/CFSG-story/)** · [Four chapters](Atlas-index.md) · [How the reader works](#from-a-sentence-to-a-proof) · [Build and check the site](DEVELOPMENT.md) · [Lean Reader Toolkit](https://github.com/homeowmorphism/lean-reader-toolkit)

![The classification theorem beside an engraving of the icosahedron.](docs/images/cover.jpg)

## Read the story

Start with [the classification theorem](https://homeowmorphism.com/CFSG-story/) or jump to [the cyclic example with Lean open](https://homeowmorphism.com/CFSG-story/?lean=cyclic#cyclic). For offline reading, open `dist/index.html` in a browser after downloading the source. In the standalone website ZIP, open `index.html` at the top level. The drawings, local definitions and saved proof annotations work offline. External sources and Live Lean require a connection.

| Chapter | What to look for |
| --- | --- |
| [The Classification](dist/index.html) | Compare the clocks and the solid, then explore all four classes. |
| [History](dist/history.html) | Follow a claim from Galois’s letter into a modern proof and meet the people who worked on the classification. |
| [The proof](dist/map.html) | Suppose the list missed a group. What can we deduce about the smallest one? |
| [References](dist/references.html) | Find the 75 cited works, contributor roles, source editions, image credits and teaching research. |

## From a sentence to a proof

Click a numbered citation to read the bibliographic entry in the same margin as the Lean code. **Back to Lean** returns to the definition you were reading. On a phone the margin opens below the text.

In the cyclic example, choose **prime order**. Axiom’s proof opens beside the sentence with `p.Prime` highlighted. Choose **simple** to move to `IsSimpleGroup`. Hover or focus a name for a preview. Click to follow its definition in the margin. When only a preview is available, a click keeps it open below the code. Ctrl-click (⌘-click on a Mac) to go straight to the declaration on GitHub. Choose **Try p ≠ 0 instead** to see why the proof fails.

![Links from prose to a Lean proof, build-time checks, definition lookup and the optional online editor.](docs/architecture.svg)

CFSG-story uses the [Lean Reader Toolkit](https://github.com/homeowmorphism/lean-reader-toolkit) to publish four static HTML chapters. Serving the story requires no Lean server.

| Component | How the story uses it |
| --- | --- |
| [Annotation generator](lean_reader/literature.py) | Converts the author’s phrase selections into [Literature Links](https://github.com/mathlib-initiative/literature-links) records. For example, **prime order** points to the bytes spelling `p.Prime` in a pinned Lean source file. |
| [Literature Links compiler](lean_reader/links.py) | Resolves 118 records at build time to connect 73 passages, 42 highlighted phrases and three phrase pairs in the Galois reading to their Lean counterparts. |
| [SubVerso integration](lean_reader/Read.lean) | Supplies names and types for offline previews on hover or keyboard focus. Lean 4.36.0 checked 41 of the 88 displayed excerpts in their recorded Mathlib contexts. The other 47 carry the label **Source excerpt**. |
| [Declaration browser](lean_reader/browse.js) | Lets readers follow 160 local definitions in the margin and retrace their steps with **Back**. The index also provides 619 external destinations at pinned GitHub revisions. |
| [Live Lean integration](lean_reader/live/lean-live.js) | **Edit in Live Lean** sends a supported proof and its setup to the embedded [online editor](https://live.lean-lang.org/). **Source** returns to the saved code. The editor’s Mathlib version can differ from the one used for the saved check. |

The Lean checks cover selected examples. Authors review whether the English accurately describes the formal statements.

[How the pieces fit](DEVELOPMENT.md#how-the-pieces-fit) · [Reusable reader and SubVerso tools](https://github.com/homeowmorphism/lean-reader-toolkit/blob/main/ARCHITECTURE.md) · [Accuracy and credit review](Accuracy-and-credit-audit.md)

### Build a reading of your own

The toolkit includes two proofs from this story. Its [example source](https://github.com/homeowmorphism/lean-reader-toolkit/blob/main/example/article.json) connects a phrase to a hypothesis with `"prime order": "p.Prime"`. [Change a sentence and rebuild](https://github.com/homeowmorphism/lean-reader-toolkit#make-one-edit) using Python and the saved checks, or [start with plain HTML and your own Literature Links records](https://github.com/homeowmorphism/lean-reader-toolkit#bring-your-own-literature-links).

[Download the story’s annotations](https://homeowmorphism.com/CFSG-story/literature-links.jsonl) · [Browse the JSONL file](dist/literature-links.jsonl) · [Rebuild from the records](DEVELOPMENT.md#export-literature-links)

## Four ways to meet a simple group

[![Four unnumbered illustrations link to worked examples.](docs/images/groups.jpg)](dist/index.html#groups)

Select an illustration on the opening page to try its example. The first two drawings are Cayley graphs. The others show smaller sets of points on which the groups act.

| [Cyclic groups](dist/index.html#cyclic) | [Alternating groups](dist/index.html#alternating) |
| --- | --- |
| [![A walk on six positions.](docs/images/cyclic.jpg)](dist/index.html#cyclic) | [![Sixty permutations in the Cayley graph of A₅.](docs/images/alternating.jpg)](dist/index.html#alternating) |
| Step by two on six positions. Try it again on seven. | Follow two moves through all 60 even permutations of five letters. |
| **[Groups of Lie type](dist/index.html#lie)** | **[Sporadic groups](dist/index.html#sporadic)** |
| [![The seven points of the Fano plane.](docs/images/lie.jpg)](dist/index.html#lie) | [![The design on eleven points preserved by M₁₁.](docs/images/sporadic.jpg)](dist/index.html#sporadic) |
| Choose two points. Which third point lies on their line? | Choose four points. Which fifth point completes their block? |

### How to read the Cayley graph of A₅

Each vertex is a permutation in [disjoint cycle notation](https://www.math.clemson.edu/~macaule/classes/f18_math8510/slides/f18_math8510_lecture-groups-02_h.pdf#page=2). The identity `e` fixes all five letters. The cycle **(1 5 2)** sends 1 → 5 → 2 → 1 and fixes 3 and 4. On narrow screens, select a vertex to read its cycle or choose **All 60 labels** to pan around the fully labelled graph.

An edge multiplies the current permutation on the right. Apply the rightmost permutation first.

| Start at (1 5 2) | Multiply on the right by | Result |
| --- | --- | --- |
| Solid arrow | (1 2 3 4 5) | (2 3 4) |
| Dashed edge | (1 2)(3 4) | (2 5)(3 4) |

[Try both products](dist/index.html#alternating) · [See the calculation](dist/models.js) · [Check every vertex](check.js)

## From a letter to Lean

In his last letter, Évariste Galois singled out three primes. [Read the manuscript](dist/history.html#letter) alongside the modern theorem and select matching phrases.

![Galois’s manuscript beside an English and Lean comparison of the three primes.](docs/images/letter.jpg)

A blue phrase opens the relevant lines in the margin. The three primes in the letter appear again in the statement of the modern theorem.

| [How the proof works](dist/map.html#graph) | [Sources and editions](dist/references.html) |
| --- | --- |
| [![Five disjoint triangles of commuting half-turns.](docs/images/proof.jpg)](dist/map.html#graph) | [![Bibliography with links to mathematical sources, people and files.](docs/images/references.jpg)](dist/references.html) |
| Why do the fifteen half-turns split into five triangles? | Follow 75 references, contributor credits and source revisions. |

## Run locally

To serve a source checkout, run the following from the repository root and open [the local site](http://127.0.0.1:8000/).

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

The repository includes a [snapshot of the reader](lean_reader/). A normal static rebuild needs Python 3.10+ and the JavaScript tests use Node 18+. The [development guide](DEVELOPMENT.md) covers rebuilding, refreshing the Lean checks and exporting the website. Related repositories may require GitHub access. The site builds from this checkout alone.

## License

The original software in CFSG-story is licensed under the [Apache License, Version 2.0](LICENSE). This includes the site generator, reader, interactive graphics code and tests.

The software license excludes the prose, annotations, illustrations, photographs and screenshots, including content embedded in source files. Third-party code, quoted Lean excerpts, manuscripts and fonts retain their own terms. See the [credits and source notices](https://homeowmorphism.com/CFSG-story/references.html#license) or open [the offline references](dist/references.html#license).
