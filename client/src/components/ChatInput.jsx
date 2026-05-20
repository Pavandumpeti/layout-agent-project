import { useState } from 'react'

export default function ChatInput({
  onSend,
  loading
}) {
  const [text, setText] = useState('')

  function handleSubmit(e) {
    e.preventDefault()

    if (!text.trim()) return

    onSend(text)

    setText('')
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        padding: '20px',
        borderTop:
          '1px solid rgba(255,255,255,0.08)',
        display: 'flex',
        gap: '12px'
      }}
    >
      <input
        value={text}
        onChange={(e) =>
          setText(e.target.value)
        }
        placeholder='Type your instruction...'
        disabled={loading}
        style={{
          flex: 1,
          padding: '14px 16px',
          borderRadius: '14px',
          border:
            '1px solid rgba(255,255,255,0.1)',
          background:
            'rgba(255,255,255,0.06)',
          color: 'white',
          fontSize: '14px',
          outline: 'none',
          backdropFilter: 'blur(10px)'
        }}
      />

      <button
        type='submit'
        disabled={loading}
        style={{
          padding: '14px 20px',
          borderRadius: '14px',
          border: 'none',
          background:
            'linear-gradient(135deg, #7c3aed, #2563eb)',
          color: 'white',
          fontWeight: '600',
          cursor: 'pointer',
          boxShadow:
            '0 8px 20px rgba(37,99,235,0.4)'
        }}
      >
        Send
      </button>
    </form>
  )
}