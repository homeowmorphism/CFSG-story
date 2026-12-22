// Match the actual excerpt. A topic may include several different proofs.
const runnable = new Map(Object.entries(liveContexts).map(([url, context]) =>
  [extracts[url], context]))
function liveExample(excerpt) {
  const context = runnable.get(excerpt)
  if (!context) return null
  return {
    code: context.before + excerpt + context.after,
    note: context.prompt || 'Edit this passage. Lean checks your copy using the server’s Mathlib release.'
  }
}
