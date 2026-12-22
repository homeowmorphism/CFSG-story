# CFSG-story
A historical telling of the classification of finite simple groups in both classical mathematics and Lean, wielding the old and the new.

Edition of 22 December 2026.

## Try the Lean reader

Start the local server described in the README. [Open the cyclic example alongside Axiom’s proof](http://127.0.0.1:8000/?lean=cyclic#cyclic). Follow IsSimpleGroup and H.Normal, then use Back to return to the passage. Live example opens a separate, editable exercise. The [Lean Reader Toolkit](https://github.com/homeowmorphism/lean-reader-toolkit#readme) contains the reusable reader, live editor component and setup guide. A copy of each component ships here so that the site builds from one checkout.

## Open the atlas
Open dist/index.html in a modern browser. All drawings, fonts, portraits and reading notes are included. External articles, archive records and GitHub files require internet access.

The four chapters are [The Classification](dist/index.html), [History](dist/history.html), [The proof](dist/map.html) and [References](dist/references.html). The site menu links directly to them. See [the page index](Atlas-index.md) for the locations of material from the earlier edition. The static host rules in dist/_redirects point retired paths to the new chapter sections.

The cover illustration can be dragged or rotated with the keyboard. Use Home to restore the original view. The four diagrams lead to interactive examples. A red numbered note opens its bibliographic record. Choose **View in Lean** or a blue phrase to open the passage in the resizable Live Lean editor. A click sends the text to the Lean Web server, which also checks your edits. Drag the divider or use its arrow keys. **Source** returns to the pinned lines and loads the optional declaration index for the first time. Follow a name or choose the link to the original file. A deep link using `?lean=` starts in Source. Reopening the same passage on this page keeps the current editor. Changing to a different passage replaces that session, so copy any edits you want to keep. The public server has stable Mathlib. Full CFSG and TauCeti imports need a separately provisioned [Lean Web project](https://github.com/leanprover-community/lean4web/blob/main/doc/Projects.md). In the manuscript comparison, select a phrase in either the English or Lean text to reveal the matching phrase and explanation.

## Publish to GitHub Pages

The public deployment is offline. The following instructions are for a future release. The private source stays on `main`. GitHub serves the root of the `gh-pages` branch over HTTPS at the repository path. The account’s homepage is separate.

After rebuilding and checking, commit the changes to `dist/` and push the source branch. From the project directory run `python3 -B pages.py --publish` to publish the committed files with a fast-forward push. The script exports only `HEAD:dist`, replaces the host-specific redirect rules with local HTML redirects, and adds `.nojekyll`. Running it again with identical files skips the push. No server process or database is required.

For a portable copy without publishing, run `python3 -B pages.py --zip ../CFSG-story-website.zip`. Extract the archive and open `index.html`. The Lean readings and illustrations work locally. External sources and Live Lean require an internet connection.

## Edit and rebuild
The dist folder is an ordinary static site. From the project directory run the following with Python 3.10+ and Node 18+. No dependencies need to be installed.

```sh
python3 -B plates.py
python3 -B atlas.py
python3 -B check.py
node check.js
python3 -B review.py
```

* atlas.py contains the prose, page layouts, citation keys and bibliographic metadata. It generates the four HTML files and dist/site.js using ui.js.
* All four classes are visible in sequence. Each illustration links to its worked example. Its fragment can be bookmarked. The examples use separate controls, so switching between them preserves progress. The paragraphs and the normal subgroup test in levels.py link directly to the relevant results.
* lesson.py builds the illustrated proof chapter. It calculates the paths of the two clocks and checks the five triangles by enumerating all 60 even permutations of five letters. routes.py builds the source index. dist/map.js filters the 110 file names from milestones.txt on references.html.
* passages.py contains short readings and the Mathlib source paths. folio.py indexes the excerpts in extracts.json. The reusable lean_reader package builds dist/margin.js and dist/reader.css. It takes passages, source URLs, an optional declaration index, and an optional exercise provider. The atlas supplies definitions.json and examples.js. In atlas.py, use {{key|a ~key phrase~ in the sentence}} to link a claim to a registered entry. Numbered sources can immediately follow the claim. The Axiom manifest at b74053f pins TauCeti d91980b and Mathlib fc4f59e. The bibliography lists those files and the license. The displayed code uses the original characters and line order. Wrapping and interactive highlights are presentation features.
* examples.js matches the exact passage text against live-contexts.json. Each entry records the source URL and the context before and after the unchanged excerpt. Run `python3 -B verify_live.py` inside the pinned Mathlib environment to check each editable unit separately. dist/lean-live.js embeds the hosted editor only when requested. Its upstream is [Lean Web](https://github.com/leanprover-community/lean4web). The component needs no local server beyond static file hosting.
* definitions.py selects the source files, ambiguous names, and manual ranges. lean_reader/index.py discovers short declarations within the chosen excerpts. Check the results manually when changing sources. To regenerate, use python3 -B definitions.py DIRECTORY with the same cache as audit.py. The source range archive in extracts.json includes passages used to discover declarations and excerpts displayed directly in the viewer. The index uses exact token matches and selected aliases. It does not perform type inference or offer tactic states.
* scope.py holds the full English readings of the selected statements or clauses. audit.py checks Lean excerpts, the number of paired highlights, and the exact text of the cited source ranges. Run python3 -B audit.py --download to fetch the source files at the pinned commits for a transcription check. The audit does not verify the mathematics of the prose.
* reading.py holds the facing-page manuscript, paired excerpts, explanations and additional citations. lean_reader.parallel renders the two texts. Mark corresponding phrases with braces in sequence. Add one explanation for every pair. Source keys resolve to fixed commits in the bibliography.
* cubes.py computes the five inscribed cubes and checks the 60 induced permutations. review.py checks the Fano action independently, then compares the attribution and the Mathieu data to original records when run with a cache. To repeat the full audit, run `python3 -B audit.py --cache DIRECTORY --download` if the source cache is empty, then `python3 -B review.py --cache DIRECTORY`. The second command retrieves the public Axiom records if needed.
* plates.py generates the SVG illustrations from the mathematical models. It also checks the girth of the Tutte graph.
* dist/engraving.js draws the icosahedron. dist/models.js and dist/groups.js implement the four explorations. dist/permutations.js enumerates any small permutation group supplied by its generators. The unnumbered overview illustrations link to labelled examples. The site theme in dist/style.css is independent of the reader stylesheet.
* check.py checks local files and anchors, and requires every reference to be cited. It does not test the availability of outside websites. check.js tests the finite models, independently of browser rendering.
* Lean links point to published sources. These tests do not build the Lean projects. See the version note and linked repositories in dist/references.html#versions for build instructions and review status.

Bibliographic and image credits appear in dist/references.html. Font license files accompany the fonts. Short mathematical excerpts link to their original sources. The site distributes no compiled Lean proof or Lean library.

## Teaching design, 22 December 2026

The proof chapter follows one continuous argument, with two worked examples before the general cases. More technical proofs sit in the margin and in linked notes. The bibliography includes the evidence and limitations under “Why the proof begins with two clocks”. DeStefano and LeFevre (2007, https://doi.org/10.1016/j.chb.2005.08.012) reviewed hypertext navigation and cognitive load. Barbieri and colleagues (2023, https://doi.org/10.1007/s10648-023-09745-1) synthesized 55 mathematics studies of worked examples. Neither study evaluated this site or the teaching of this theorem. The layout is an editorial choice that has yet to be tested with readers.

The labeled button and underlined phrases give readers two visible ways to find the same source. The code icon also distinguishes them from red historical links. See the bibliography for Fitzsimmons, Weal and Drieghe (2019), Moran (2017), and W3C guidance. The exact design has been checked on desktop and phone layouts, without a controlled study of readers.


### Narrative decisions

The target reader can follow a permutation but may never have met a normal subgroup. The opening aim is to distinguish the size of a group from simplicity. In the proof the reader should be able to say why a counterexample has an involution and where minimality is used. The seven-point action gives the same mathematical referent to the nineteenth-century letter and the modern correction.

A targeted literature check on 22 December 2026 examined the following evidence. It informed the editing decisions. We have not measured learning among visitors.

* [Mar, Li, Nguyen and Ta (2021), Table 3 and Discussion](https://doi.org/10.3758/s13423-020-01853-1) synthesized 150 estimates from over 33,000 participants. The pooled advantage for narrative in comprehension and recall was Hedges’ g = 0.55 (95% CI 0.31 to 0.79). Estimates varied considerably and the authors flagged potential publication bias, especially for memory. We used a recurring example while keeping the exact statement first.
* [Lin-Siegler and colleagues (2016), pp. 317–322](https://doi.org/10.1037/edu0000092) assigned 402 ninth and tenth graders to three types of scientist biographies. Students in the struggle conditions earned higher subsequent science grades than those reading achievement stories. Those grades give little direct evidence about adult readers of mathematics. The history follows specific proof difficulties documented by participants and separates them from the later solutions.
* [Barbieri and colleagues (2023)](https://doi.org/10.1007/s10648-023-09745-1) synthesized 55 experimental and quasi-experimental studies of worked examples in mathematics (mean g = 0.48). We used the two clocks and the five triangles to work through particular cases before stating general results. The studies do not identify an optimal layout for a web-based proof.
