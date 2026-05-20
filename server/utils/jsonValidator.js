export function validateLayout(
  layout
) {
  if (!layout) {
    throw new Error(
      'Layout missing'
    )
  }

  if (
    !Array.isArray(
      layout.rootNodes
    )
  ) {
    throw new Error(
      'Invalid rootNodes'
    )
  }

  if (
    typeof layout.nodes !==
    'object'
  ) {
    throw new Error(
      'Invalid nodes'
    )
  }

  return true
} 