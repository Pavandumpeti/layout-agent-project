export default function WireframePreview({
  layout
}) {
  const rootId = layout.rootNodes[0]

  const artboard = layout.nodes[rootId]

  const children =
    artboard.children
      .map((id) => layout.nodes[id])

      // REMOVE VERY SMALL DECORATIVE ICONS
      .filter((node) => {
        return !(
          node.type === 'image' &&
          node.width < 55 &&
          node.height < 55
        )
      })

  return (
    <div>
      {/* TITLE */}
      <h2 className="section-title">
        Live Wireframe Preview
      </h2>

      {/* WRAPPER */}
      <div className="wireframe-wrapper">
        {/* ARTBOARD */}
        <div
          className="wireframe-board"
          style={{
            aspectRatio: `${artboard.width}/${artboard.height}`,

            position: 'relative',

            background: '#dfe7f5',

            overflow: 'hidden'
          }}
        >
          {children.map((node, index) => {
            const isText =
              node.type === 'text'

            const isImage =
              node.type === 'image'

            const isShape =
              node.type === 'shape'

            // BACKGROUND COLORS
            let background =
              'rgba(255,255,255,0.15)'

            if (isImage) {
              background =
                'rgba(96,165,250,0.25)'
            }

            if (isText) {
              background =
                'rgba(251,191,36,0.18)'
            }

            if (isShape) {
              background =
                'rgba(248,113,113,0.25)'
            }

            // SPECIAL STYLES
            if (
              node.name === 'Product.png'
            ) {
              background =
                'rgba(96,165,250,0.35)'
            }

            if (
              node.name ===
              'Background.png'
            ) {
              background =
                'rgba(255,255,255,0.35)'
            }

            // TEXT CONTENT
            const textContent =
              node.data?.content ||
              node.name

            // FONT SIZE
            const fontSize =
              node.style?.visual
                ?.fontSize || 32

            return (
              <div
                key={node.id}
                style={{
                  position: 'absolute',

                  left: `${
                    node.nx * 100
                  }%`,

                  top: `${
                    node.ny * 100
                  }%`,

                  width: `${
                    node.nw * 100
                  }%`,

                  height: `${
                    node.nh * 100
                  }%`,

                  background,

                  border:
                    '1px solid rgba(0,0,0,0.08)',

                  borderRadius: isShape
                    ? '999px'
                    : '20px',

                  display: 'flex',

                  justifyContent:
                    'center',

                  alignItems: 'center',

                  overflow: 'hidden',

                  padding: '10px',

                  textAlign: 'center',

                  zIndex:
                    node.name ===
                    'Background.png'
                      ? 0
                      : index + 1,

                  backdropFilter:
                    'blur(2px)'
                }}
              >
                {/* ======================
                    BACKGROUND IMAGE
                ====================== */}

                {node.name ===
                  'Background.png' && (
                  <div
                    style={{
                      width: '100%',
                      height: '100%',

                      background:
                        'linear-gradient(to bottom, #f8fafc, #e2e8f0)'
                    }}
                  />
                )}

                {/* ======================
                    PRODUCT IMAGE
                ====================== */}

                {isImage &&
                  node.name ===
                    'Product.png' && (
                    <div>
                      <div
                        style={{
                          fontSize:
                            '42px',

                          marginBottom:
                            '8px'
                        }}
                      >
                        🛋️
                      </div>

                      <div
                        style={{
                          fontSize:
                            '15px',

                          fontWeight:
                            '700',

                          color:
                            '#0f172a'
                        }}
                      >
                        Product Image
                      </div>
                    </div>
                  )}

                {/* ======================
                    TEXT NODES
                ====================== */}

                {isText && (
                  <div
                    style={{
                      width: '100%',

                      whiteSpace:
                        'pre-wrap',

                      overflow:
                        'hidden',

                      wordBreak:
                        'break-word',

                      color:
                        '#111827',

                      fontWeight:
                        node.style
                          ?.visual
                          ?.fontWeight ||
                        500,

                      fontStyle:
                        node.style
                          ?.visual
                          ?.fontStyle ||
                        'normal',

                      fontSize: `${Math.max(
                        fontSize * 0.22,
                        14
                      )}px`,

                      lineHeight:
                        '1.2'
                    }}
                  >
                    {textContent}
                  </div>
                )}

                {/* ======================
                    SHAPES
                ====================== */}

                {isShape && (
                  <div
                    style={{
                      width: '100%',
                      height: '100%',

                      borderRadius:
                        '999px',

                      background:
                        'rgba(251,191,36,0.65)'
                    }}
                  />
                )}

                {/* ======================
                    NORMAL IMAGES
                ====================== */}

                {isImage &&
                  node.name !==
                    'Background.png' &&
                  node.name !==
                    'Product.png' && (
                    <div
                      style={{
                        fontSize:
                          '11px',

                        fontWeight:
                          '700',

                        color:
                          '#0f172a'
                      }}
                    >
                      {node.name}
                    </div>
                  )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}