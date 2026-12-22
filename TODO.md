# CFSG-story · Decisions and TODOs

## Current queue, newest first

- [x] **Style and speed.** The book frame displays the selected lines immediately while Live Lean connects. The server controls its own editor. Reopening the same passage keeps the current edit. Selecting a different passage replaces the session. The optional 88 KB source index loads only when annotations are requested.
- [x] **Put Live Lean in the page.** Selecting a blue phrase or **View in Lean** opens the real resizable editor. **Source** returns to the local lines. Source details can also open the full pinned file using Lean Web’s file URL option. Tested a live edit, Lean’s response, source switching and resizing, plus separate layout tests at 390 and 1250 pixels.
- [x] **Open the [local preview](http://127.0.0.1:8000/#cyclic).** It stays separate from the public deployment.
- [x] **Match the text to the code.** All 88 distinct cited passages open as editable copies. Lean 4.36.0 checked 39 independently using the exact Mathlib revision. The hosted server’s Mathlib version can change. The remote edit tests covered the cyclic and alternating passages.
- [ ] **Full verification is still open.** The other 49 passages need surrounding declarations, a project installation, or both. Full coverage needs a Lean Web project with compatible builds of TauCeti, CFSG and CFSG-applications and a check of each excerpt in context. No additional server has been deployed.
- [x] **Unpublish CFSG-story from homeowmorphism.com.** This supersedes the earlier launch. All four chapters returned 404, the homepage returned 200 and both source repos stayed private. The original deployment branch is intact. Publishing again requires a new deployment.
- [x] **Retire separate exercises.** The old button selected a different example by topic. The live editor now receives the passage itself.
- [x] **Open an embedding-button PR for review.** [Draft #1](https://github.com/homeowmorphism/lean4web/pull/1) targets the existing public fork. It contains six Lean Web files and no private story material. It has not been sent upstream or merged. The client build and type check, two Cypress tests and a separate iframe editing test passed. The broader Cypress type check reports errors in an existing spec and in dependency resolution.

## Earlier work, newest first

The publication entries and hosted links below describe earlier releases. The current queue above supersedes those deployment decisions.

- [x] **Host the story on GitHub Pages.** Publish the finished website at [homeowmorphism.com/CFSG-story/](https://homeowmorphism.com/CFSG-story/) over HTTPS. Keep the source and toolkit repositories private. Only the static site and local redirect pages belong on the publishing branch.
- [x] **Check storage.** The website is 3,508,512 bytes including redirects. The five historical images account for 2,705,126 bytes. Live Lean runs remotely on demand.

- [x] **Use the story as the demo.** [Open prime order in Lean](https://homeowmorphism.com/CFSG-story/?lean=cyclic#cyclic) and [open the five-letter threshold](https://homeowmorphism.com/CFSG-story/?lean=alternating#alternating). Both links start with the relevant source visible.
- [x] **Consolidate the tooling.** One private [Lean Reader Toolkit](https://github.com/homeowmorphism/lean-reader-toolkit#readme) contains the offline reader, source index, paired readings, embedded editor and group calculations. The component history is preserved. Its previous repository points to the toolkit.
- [x] **Connect the projects.** The [story README](https://github.com/homeowmorphism/CFSG-story#readme) links to the toolkit, the component and the integration guide. The toolkit README leads with real screenshots and links back to the working site.
- [x] **Rename the project.** Use [CFSG-story](https://github.com/homeowmorphism/CFSG-story) for the private story repository, website title, project documentation and source downloads. Keep the homeowmorphism masthead and public URL.
- [x] **Use classification examples.** Replace the letter puzzle with two passages from Axiom’s theorem, walks on six and seven positions, and a permutation of five letters. Check both exercises in Lean 4.36.0.
- [x] **Use standard notation.** Check [all 60 vertices](https://homeowmorphism.com/CFSG-story/#alternating), both right products and the identity. Use coordinate triples on the [Fano plane](https://homeowmorphism.com/CFSG-story/#lie). Leave the four overview drawings unnumbered.
- [x] **Share the website.** The [public story](https://homeowmorphism.com/CFSG-story/) is accessible with the link. The GitHub repositories remain private.
- [x] **Exposition and sources.** Start with the theorem and four classes, use four chapters, keep Lean alongside the prose and document the [accuracy and credit review](Accuracy-and-credit-audit.md).

## Outstanding decisions

None for this release.

## Scope of the checks

The source reader follows its supplied index. The live editor uses a remote server. Both exercises and the source transcriptions were checked. The complete classification proof was not rebuilt.

## Earlier work, newest phase first

These are historical entries. The public sharing decision above supersedes earlier website privacy settings. The repositories remain private.

### Private edition 12 · Illustrations, explanation and reusable tools

- [x] Deploy the [private site](https://homeowmorphism.com/CFSG-story/#groups) with its existing access settings. Verify the delivered asset versions and rebuild the [site archive](CFSG-story.zip) from a clean directory.
- [x] Recheck the 120 source ranges, 160 definition links, attribution records, diagrams and group computations.
- [x] Rebuild the toolkit from its archive, run all 13 tests and check Example.lean in Lean 4.36.0.
- [x] Document how the tools fit together. Check definition previews, navigation, Back, the four highlighted constructors and operation without an editor.
- [x] Isolate permutation enumeration and conjugacy class calculations. Include the independent Live Lean component in the [toolkit](Lean-Reader-Toolkit.zip).
- [x] Extract the source reader, paired passages, declaration index and range checks. Build the atlas and a separate [demo](Lean-reader-demo.html) with the same implementation.
- [x] Change the link and heading to [What makes a group simple?](https://homeowmorphism.com/CFSG-story/#meaning). Compare the 60 clock shifts with the 60 rotations.
- [x] Restore the four unnumbered overview illustrations. Compare them byte for byte with the earlier edition and keep the labelled examples and history figure.

### Editorial review and illustrations

- [x] Verify the deployed changes and package the 63-file archive, page index and [accuracy and credit audit](Accuracy-and-credit-audit.md).
- [x] Check all 31 authors, the six advisers and three maintainers against the original records.
- [x] Simplify the Lean reader and test one matching highlight, Back, source details and the separate exercise.
- [x] Show all four classes consecutively, with permanent underlined headings, arrows and linked illustrations.
- [x] Credit the classroom sources and illustrate the five cubes permuted by the 60 rotations.
- [x] Replace the seven identical class buttons with the C₆ and C₇ comparison. Keep the class-size argument for A₅.
- [x] Check the revised desktop and mobile pages, source links, examples and private release.
- [x] Label the Cayley graphs and explain the symbols and the group actions.
- [x] Study Quanta’s mathematical reporting and revise the exposition.
- [x] Challenge the mathematics, historical claims, examples and their Lean counterparts against the sources.
- [x] Audit contributors, authors, software credits and source acknowledgments.
- [x] Explain the Live Lean component with a worked example and screenshots in its private repository.

### The writing

- [x] Refresh the private site and downloadable copy, then verify the updated text on the hosted site.
- [x] Document the evidence and its limits. Run the source and navigation audits.
- [x] Preserve the citations, historical qualifications and matches between mathematical claims and code.
- [x] Revise the four classes, the historical sequence and the argument for completeness. Keep the theorem first.
- [x] Check scientific literature on narrative comprehension and mathematical explanation.
- [x] Save the project description in the README, page index and HTML metadata.
- [x] Change the header link on all four pages to “homeowmorphism” and retain the seal.

### Live Lean

- [x] Check the editor on a narrow screen and in the hosted atlas.
- [x] Connect the window to article passages and label what runs in Mathlib.
- [x] Test it and verify private repository visibility.
- [x] Build a drop-in component for the small live window, including a return path and an enlarged view.
- [x] Stop the larger index build. Keep the existing, pinned source reader intact.
- [x] Test inline type checking, the InfoView and cross-file navigation at 440 pixels.
- [x] Verify the open-source editor, project list and embedding options.

### Earlier edition

- [x] Publish privately, open updated site, and report the completed list.
- [x] Refresh the downloadable site and index.
- [x] Verify desktop and mobile interactions, citations, routes and examples.
- [x] Audit source destinations, attribution and transcript fidelity.
- [x] Support tap, click, return, and original source navigation.
- [x] Add source-linked hover and keyboard previews.
- [x] Evaluate Proof notes, remove duplication and keep useful details accessible inline.
- [x] Check independent navigation review and finish page index.
- [x] Confirm all four group diagrams and their separate state.
- [x] Restore the original four links on desktop and mobile.
- [x] Audit 12 pages and merge into four destinations.
