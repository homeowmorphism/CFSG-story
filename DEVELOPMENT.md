# CFSG-story
A historical telling of the classification of finite simple groups in both classical mathematics and Lean, wielding the old and the new.

Edition of 24 December 2026.

## Try the Lean reader

Start the local server described in the README. [Open Axiom’s cyclic proof](http://127.0.0.1:8000/?lean=cyclic#cyclic). Follow a linked lemma, then select **Back** to return to the cited passage. The [Lean Reader Toolkit](https://github.com/homeowmorphism/lean-reader-toolkit#readme) is the source of the reader, checker and Live Lean component. This checkout includes a self-contained copy.

## How the pieces fit

![The author supplies phrase links, the build saves checks and a declaration index, and the browser opens an offline proof or an optional online editor.](docs/architecture.svg)

The [toolkit architecture](https://github.com/homeowmorphism/lean-reader-toolkit/blob/main/ARCHITECTURE.md) traces a single example. Here, [atlas.py](atlas.py) marks the phrase, [folio.py](folio.py) selects the source, and [proofs/build.py](proofs/build.py) supplies the checking context. [The checker](lean_reader/checks.py) and [SubVerso adapter](lean_reader/Read.lean) are reusable. The [binder rules](proofs/binders.py) and [reviewed aliases](proofs/names.py) reflect this specific collection of passages.

## Update the bundled reader

Run `python3 -B sync_reader.py` to verify the bundled files against `reader-version.json`. To compare with a local toolkit checkout, add `--toolkit ../lean-reader-toolkit`. The story builds without a sibling checkout or an installed package.

Make reusable changes in the toolkit first. Review the diff, then import the snapshot with `python3 -B sync_reader.py --toolkit ../lean-reader-toolkit --update`. This replaces the bundled package and permutation helper. The normal build copies the live component into the site. If compiler code changed, regenerate the annotations and declaration locations below. Rebuild with `python3 -B atlas.py`, run `python3 -B check.py` and `node check.js`, then run the browser checks. Keep the choice of examples, negative control, aliases, project names and context-specific disambiguation in the story's `proofs/` directory.

## Open the website
Open dist/index.html in a modern browser. All drawings, fonts, portraits and reading notes are included. External articles, archive records and GitHub files require internet access.

The four chapters are [The Classification](dist/index.html), [History](dist/history.html), [The proof](dist/map.html) and [References](dist/references.html). The site menu links directly to them. See [the page index](Atlas-index.md) for the locations of material from the earlier edition. The static host rules in dist/_redirects point retired paths to the new chapter sections.

Drag the cover engraving or rotate it with the arrow keys. Home restores the original view. Select a red reference to open its bibliographic record. A blue phrase or **View in Lean** opens the annotated source beside the prose. Drag the divider or use its arrow keys. For independently checked excerpts, **Edit in Live Lean** in the margin header starts the hosted editor on demand. It receives the displayed lines, including the nonzero variant if selected, with their setup. Edits stay inside the editor. **Source** returns to the local reading.

## Publish to GitHub Pages

The site is static. Serve only `dist/` or unpack the website ZIP at the root of a static host. The ZIP includes local HTML redirects for older links. It works from a project subdirectory. The build needs no database.

To create the ZIP from a reviewed build, run `python3 -B pages.py --zip ../CFSG-story-website.zip`. Open the extracted `index.html`. This command reads the current `dist/` directory. Check its contents before sharing.

Publishing is a separate action for a configured GitHub Pages repository. After reviewing and committing the site, `python3 -B pages.py --publish` exports only the committed `HEAD:dist` tree, generates redirects and pushes the result to the remote `gh-pages` branch. The command requires a clean `dist/` and skips unchanged output.

## Edit and rebuild
The dist folder is an ordinary static site. From the project directory run the following with Python 3.10+ and Node 18+. No dependencies need to be installed.

```sh
python3 -B plates.py
python3 -B atlas.py
python3 -B check.py
node check.js
python3 -B review.py
```

## Export Literature Links

`python3 -B atlas.py` converts the author’s shorthand to [Literature Links](https://github.com/mathlib-initiative/literature-links) records. The [reader compiler](lean_reader/links.py) then resolves the records against the prose and local Lean sources to assign every clickable destination. The [companion file](dist/literature-links.jsonl) ships with the site. Reading the story makes no extra request.

To supply the complete set of bindings directly, try a round trip with the published file.

```sh
python3 -B atlas.py --links dist/literature-links.jsonl
python3 -B check.py
git diff --exit-code -- dist
```

This mode takes the layout and available topics from the story and the destinations from the file. Keep one record for each control, including the three Galois pairs. The compiler checks the quote, page fingerprint if supplied, source revision and source location before writing the pages. Use a separate input file for edits and pass it with `--links` on each build. Running without that option regenerates the records from the shorthand. For new prose without an existing layout, see [the toolkit’s plain HTML importer](https://github.com/homeowmorphism/lean-reader-toolkit/blob/main/GUIDE.md#read-literature-links).

The export covers 73 whole passages, 42 marked phrases and three pairs in the Galois reading. Each record selects a quote in a specific HTML file by URL and SHA-256 digest. Whole passages point to the opening excerpt by module and lines. Phrase selections point to exact UTF-8 bytes in a Lean module at a pinned commit. Other tabs and definition previews supply context and do not generate additional claims. The export makes no assertion of equivalence or formal verification.

[story_links.py](story_links.py) supplies the canonical site URL, project roots, declaration names and the source for the parallel reading. [The toolkit](lean_reader/literature.py) handles selection and serialization. All 88 displayed excerpts have saved positions, so adding a phrase to one of them only requires an ordinary rebuild. After changing a pinned excerpt or adding a new source, refresh [the positions](proofs/literature-positions.json) with `python3 -B audit.py --download --update-positions`, then rebuild. Use `--cache DIRECTORY` in place of `--download` with the pinned files already saved.

Run `python3 -B check.py` to detect a stale export, duplicate records or missing links. `python3 -B audit.py --download` checks the source ranges and reads back every selected byte range. With the [upstream checker](https://github.com/mathlib-initiative/literature-links#try-it) installed, run `literature-links validate dist/literature-links.jsonl` to check the file format independently.

## Regenerate the annotations

The normal static build uses the generated `dist/lean-annotations.js`. Lean and SubVerso are needed only to regenerate it. Each check uses the exact lines from `extracts.json` and its explicit setup from `live-contexts.json`. The negative example changes one assumption. The builder requires that Lean reject it for the intended reason.

Use a built, clean Mathlib checkout at `fc4f59e577feb1a4956671bc04ac18aaaf8cd842` with its Lake dependencies. [SubVerso](https://github.com/leanprover/subverso/tree/d2bedd2af4a6fed903c47d21c7fc86a86f930d3f) must be built with that same Lean toolchain. From the story checkout, with `MATHLIB_ROOT` set to the Mathlib checkout, run the following.

```sh
export ELAN_TOOLCHAIN=leanprover/lean4:v4.36.0
git clone https://github.com/leanprover/subverso.git ../subverso
git -C ../subverso checkout d2bedd2af4a6fed903c47d21c7fc86a86f930d3f
(cd ../subverso && lake build subverso-extract-mod)
export LEAN_PATH="$(cd "$MATHLIB_ROOT" && lake env python3 -c 'import os; print(os.pathsep.join(os.path.abspath(p) for p in os.environ["LEAN_PATH"].split(os.pathsep) if p))')"
python3 -B proofs/build.py ../subverso --jobs 2
python3 -B proofs/locations.py
python3 -B atlas.py
python3 -B check.py
```

`proofs/build.py` checks the pins and calls Lean independently for each passage. Extraction alone can succeed on erroneous input. The builder reads SubVerso's module files with the same library via `lean_reader/Read.lean`. It checks the reconstructed source byte for byte, clips annotations to the excerpt, and converts Lean's byte positions to UTF-16 offsets for JavaScript. A change to a checked source range or its setup invalidates the saved checks. Rerun the builder when the exporter changes as well.

For the 41 independently checked excerpts, `atlas.py` checks that the saved fingerprints still match the source, setup and pinned versions. Separately, run `python3 -B audit.py --download` with a fresh cache to compare all 120 stored ranges and the 160 local definitions with the upstream files. The 88 displayed excerpts include 47 that have only this transcription check. To check a fragment inside a proof, compile its enclosing declaration with the original imports and local context, then extract the displayed lines from that file.

## Definition navigation

Hover or focus a name to preview it. Click or tap to follow indexed definitions and use **Back** to retrace them. At the edge of the index, a click keeps the available preview open below the code. Ctrl-click or ⌘-click a linked name to go directly to the pinned declaration or the line that introduces a local variable on GitHub. The source link beneath the code always opens the passage itself.

- `proofs/locations.py` uses Lean’s module and declaration ranges from `lean_reader/Locations.lean` to generate `proofs/locations.json` and `proofs/signatures.json`. Regenerate both after changing the index or pinned libraries. This edition has 352 generated targets from Lean 4.36.0 and Mathlib at the commit above.
- `proofs/project.json` adds pinned declarations, constructors and fields. The combined table covers 619 names. `proofs/names.py` handles contextual spellings. `proofs/binders.py` records variables introduced before the excerpt. Checked passages use SubVerso’s local variable identities. Other passages use the reviewed mappings and syntax of the surrounding lines. Those mappings need review whenever a passage changes, especially if a name is reused in a new scope.
- Run `node bench/links.cjs` for the standalone navigation tests, also included in `node check.js`. They render 88 excerpts and 160 definitions, check named tokens for dead ends and test highlighted phrases, including the two different meanings of the field `Group`. Run `python3 -B audit.py --download --destinations` to compare the 619 external previews with the pinned lines in 213 source files. Both checks can pass even when a manually chosen name has the wrong meaning in context.

The page loads the declaration index on first use and the type annotations only on a passage with a supported setup. No classification library is downloaded into a reader's browser. Live Lean receives the excerpt and setup only when someone chooses to edit. Its Mathlib release may differ. Neither checking isolated snippets nor matching transcriptions establishes the correctness of the entire classification proof or its informal explanation.

## Browser and performance checks

Serve the checkout root locally with `python3 -m http.server 8001 --bind 127.0.0.1`. The test pages sit outside the website.

- [Reader checks](http://127.0.0.1:8001/bench/reader.html) open each cited excerpt, compare the rendered code and source links, verify editing availability, and exercise the counterexample, nested definition links, GitHub destinations and return navigation. No editor should start during reading.
- [Hover checks](http://127.0.0.1:8001/bench/hover.html) measure first and subsequent previews with synthetic pointer events at widths of 390 and 788 CSS pixels. Check that hovering between names keeps the old preview visible until the next one appears, that keyboard focus opens a preview, that Escape closes only the preview, and that the editor action stays within the header. Manually confirm pointer and live editor behavior in the actual reader as well.
- [Graph benchmark](http://127.0.0.1:8001/bench/) measures 72 moves at each of two CSS widths, including synchronous layout, and reports frame intervals separately. It checks retained vertices, repeated traversals, undo, selection, zoom, and keyboard controls. A sibling `before/` copy of an earlier site enables `/bench/?compare`. Compare the same browser and viewport and keep the tab active. Measurements vary by browser and device.
- With the pointer over the fitted graph, scroll down until the graph is offscreen. Check the enlarged graph independently. The fitted diagram must never capture the page scroll. Only the enlarged diagram needs an internal scroll area.

## Project files

* atlas.py contains the prose, page layouts, citation keys and bibliographic metadata. It generates the four HTML files and dist/site.js using ui.js.
* All four classes are visible in sequence. Each illustration links to its worked example. Its fragment can be bookmarked. The examples use separate controls, so switching between them preserves progress. The paragraphs and the normal subgroup test in levels.py link directly to the relevant results.
* lesson.py builds the illustrated proof chapter. It calculates the paths of the two clocks and checks the five triangles by enumerating all 60 even permutations of five letters. routes.py builds the source index. dist/map.js filters the 110 file names from milestones.txt on references.html.
* passages.py contains short readings and the Mathlib source paths. folio.py indexes the excerpts in extracts.json. The reusable lean_reader package builds dist/margin.js and dist/reader.css. It takes passages, source URLs, an optional declaration index, and an optional exercise provider. The atlas supplies definitions.json, live-contexts.json and a check plan in proofs/build.py. In atlas.py, use {{key|a ~key phrase~ in the sentence}} to link a claim to a registered entry. Numbered sources can immediately follow the claim. The Axiom manifest at b74053f pins TauCeti d91980b and Mathlib fc4f59e. The bibliography lists those files and the license. The displayed code uses the original characters and line order. Wrapping and interactive highlights are presentation features.
* The reader selects the recorded setup by the exact source URL and matches the displayed text against its checked version. Each entry records the source URL and the context before and after the unchanged excerpt. Run `python3 -B verify_live.py` inside the pinned Mathlib environment to check each editable unit separately. dist/lean-live.js embeds the hosted editor only when requested. Its upstream is [Lean Web](https://github.com/leanprover-community/lean4web). The component needs no local server beyond static file hosting.
* definitions.py selects the source files, ambiguous names, and manual ranges. lean_reader/index.py discovers short declarations within the chosen excerpts. Check the results manually when changing sources. To regenerate, use python3 -B definitions.py DIRECTORY with the same cache as audit.py. The source range archive in extracts.json includes passages used to discover declarations and excerpts displayed directly in the viewer. The curated index supplies source destinations. Compiler-resolved names and types are available on independently checked excerpts.
* scope.py holds the full English readings of the selected statements or clauses. audit.py checks Lean excerpts, the number of paired highlights, and the exact text of the cited source ranges. Run python3 -B audit.py --download to fetch the source files at the pinned commits for a transcription check. The audit does not verify the mathematics of the prose.
* reading.py holds the facing-page manuscript, paired excerpts, explanations and additional citations. lean_reader.parallel renders the two texts. Mark corresponding phrases with braces in sequence. Add one explanation for every pair. Source keys resolve to fixed commits in the bibliography.
* cubes.py computes the five inscribed cubes and checks the 60 induced permutations. review.py checks the Fano action independently, then compares the attribution and the Mathieu data to original records when run with a cache. To repeat the full audit, run `python3 -B audit.py --cache DIRECTORY --download --destinations` if the source cache is empty, then `python3 -B review.py --cache DIRECTORY`. The second command retrieves the public Axiom records if needed.
* plates.py generates the SVG illustrations from the mathematical models. It also checks the girth of the Tutte graph.
* dist/engraving.js draws the icosahedron. dist/models.js and dist/groups.js implement the four explorations. dist/permutations.js enumerates any small permutation group supplied by its generators. The unnumbered overview illustrations link to labelled examples. The site theme in dist/style.css is independent of the reader stylesheet.
* check.py checks local files and anchors, and requires every reference to be cited. It does not test the availability of outside websites. check.js tests the finite models and Lean links without a browser.
* Lean links point to published sources. These tests do not build the Lean projects. See the version note and linked repositories in dist/references.html#versions for build instructions and review status.

Bibliographic and image credits appear in dist/references.html. Font license files accompany the fonts. Short mathematical excerpts link to their original sources. The site distributes no compiled Lean proof or Lean library.

## Teaching design

The proof chapter follows one continuous argument, with two worked examples before the general cases. More technical proofs sit in the margin and in linked notes. The bibliography includes the evidence and limitations under “Why the proof begins with two clocks”. DeStefano and LeFevre (2007, https://doi.org/10.1016/j.chb.2005.08.012) reviewed hypertext navigation and cognitive load. Barbieri and colleagues (2023, https://doi.org/10.1007/s10648-023-09745-1) synthesized 55 mathematics studies of worked examples. Neither study evaluated this site or the teaching of this theorem. The layout is an editorial choice that has yet to be tested with readers.

The labeled button and underlined phrases give readers two visible ways to find the same source. The code icon also distinguishes them from red historical links. See the bibliography for Fitzsimmons, Weal and Drieghe (2019), Moran (2017), and W3C guidance. The exact design has been checked on desktop and phone layouts, without a controlled study of readers.


### Narrative decisions

The target reader can follow a permutation but may never have met a normal subgroup. The opening aim is to distinguish the size of a group from simplicity. In the proof the reader should be able to say why a counterexample has an involution and where minimality is used. The seven-point action gives the same mathematical referent to the nineteenth-century letter and the modern correction.

A targeted literature check on 22 December 2026 examined the following evidence. It informed the editing decisions. We have not measured learning among visitors.

* [Mar, Li, Nguyen and Ta (2021), Table 3 and Discussion](https://doi.org/10.3758/s13423-020-01853-1) synthesized 150 estimates from over 33,000 participants. The pooled advantage for narrative in comprehension and recall was Hedges’ g = 0.55 (95% CI 0.31 to 0.79). Estimates varied considerably and the authors flagged potential publication bias, especially for memory. We used a recurring example while keeping the exact statement first.
* [Lin-Siegler and colleagues (2016), pp. 317–322](https://doi.org/10.1037/edu0000092) assigned 402 ninth and tenth graders to three types of scientist biographies. Students in the struggle conditions earned higher subsequent science grades than those reading achievement stories. Those grades give little direct evidence about adult readers of mathematics. The history follows specific proof difficulties documented by participants and separates them from the later solutions.
* [Barbieri and colleagues (2023)](https://doi.org/10.1007/s10648-023-09745-1) synthesized 55 experimental and quasi-experimental studies of worked examples in mathematics (mean g = 0.48). We used the two clocks and the five triangles to work through particular cases before stating general results. The studies do not identify an optimal layout for a web-based proof.
