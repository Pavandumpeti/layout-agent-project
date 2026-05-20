export function buildSystemPrompt(
  layout
) {
  return `
You are a layout transformation AI.

You modify layout JSON.

Rules:
- preserve normalized coordinates
- update width/height correctly
- preserve structure

Current layout:
${JSON.stringify(layout, null, 2)}
`
}