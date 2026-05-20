export default function MessageBubble({
  role,
  content
}) {
  const isUser = role === 'user'

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: isUser
          ? 'flex-end'
          : 'flex-start'
      }}
    >
      <div
        style={{
          maxWidth: '80%',
          padding: '14px 18px',
          borderRadius: '18px',
          background: isUser
            ? 'linear-gradient(135deg, #2563eb, #3b82f6)'
            : 'rgba(255,255,255,0.08)',
          color: 'white',
          lineHeight: '1.5',
          fontSize: '14px',
          backdropFilter: 'blur(12px)',
          border:
            '1px solid rgba(255,255,255,0.08)',
          boxShadow:
            '0 6px 20px rgba(0,0,0,0.2)'
        }}
      >
        {content}
      </div>
    </div>
  )
} 