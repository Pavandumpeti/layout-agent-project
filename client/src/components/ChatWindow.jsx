import MessageBubble from './MessageBubble'

export default function ChatWindow({
  messages,
  loading
}) {
  return (
    <div
      style={{
        flex: 1,
        overflowY: 'auto',
        padding: '20px',
        display: 'flex',
        flexDirection: 'column',
        gap: '14px'
      }}
    >
      {messages.map((message, index) => (
        <MessageBubble
          key={index}
          role={message.role}
          content={message.content}
        />
      ))}

      {loading && (
        <div
          style={{
            color: '#94a3b8',
            fontSize: '14px'
          }}
        >
          AI is thinking...
        </div>
      )}
    </div>
  )
}