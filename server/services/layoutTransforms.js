export function resizeArtboard(
  layout,
  newWidth,
  newHeight
) {
  const updated =
    structuredClone(layout)

  const rootId =
    updated.rootNodes[0]

  const artboard =
    updated.nodes[rootId]

  artboard.width = newWidth
  artboard.height = newHeight

  artboard.children.forEach(
    (childId) => {
      const node =
        updated.nodes[childId]

      node.x =
        node.nx * newWidth

      node.y =
        node.ny * newHeight

      node.width =
        node.nw * newWidth

      node.height =
        node.nh * newHeight
    }
  )

  return updated
}

export function moveNode(
  layout,
  nodeId,
  position
) {
  const updated =
    structuredClone(layout)

  const rootId =
    updated.rootNodes[0]

  const artboard =
    updated.nodes[rootId]

  const node =
    updated.nodes[nodeId]

  if (position === 'top') {
    node.y = 50
    node.ny = 50 / artboard.height
  }

  return updated
}

export function resizeNode(
  layout,
  nodeId,
  scale
) {
  const updated =
    structuredClone(layout)

  const node =
    updated.nodes[nodeId]

  node.width *= scale
  node.height *= scale

  node.nw *= scale
  node.nh *= scale

  if (
    node.type === 'text'
  ) {
    node.style.visual.fontSize *= scale
  }

  return updated
}