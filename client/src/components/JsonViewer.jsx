export default function JsonViewer({
  layout
}) {
  return (
    <div>
      <h2
        style={{
          marginBottom: '24px',
          fontSize: '28px',
          fontWeight: '700',
          color: 'white'
        }}
      >
        Layout JSON
      </h2>

      <div
        style={{
          borderRadius: '24px',
          overflow: 'hidden',
          border:
            '1px solid rgba(255,255,255,0.08)',

          boxShadow:
            '0 10px 40px rgba(0,0,0,0.3)'
        }}
      >
        <pre
          style={{
            background: '#020617',

            color: '#38bdf8',

            padding: '24px',

            overflowX: 'auto',

            overflowY: 'auto',

            fontSize: '13px',

            lineHeight: '1.7',

            maxHeight: '700px',

            margin: 0,

            fontFamily:
              'Consolas, monospace'
          }}
        >
          {JSON.stringify(
            layout,
            null,
            2
          )}
        </pre>
      </div>
    </div>
  )
}