import './App.css'

import ChatWindow from './components/ChatWindow'
import ChatInput from './components/ChatInput'
import JsonViewer from './components/JsonViewer'
import WireframePreview from './components/WireframePreview'

import { useLayoutAgent } from './hooks/useLayoutAgent'

export default function App() {
  const {
    layout,
    messages,
    loading,
    sendMessage
  } = useLayoutAgent()

  return (
    <div className="app-container">
      {/* =========================
          LEFT SIDEBAR
      ========================= */}
      <div className="sidebar">
        {/* HEADER */}
        <div className="sidebar-header">
          <h1 className="sidebar-title">
            AI Layout Agent
          </h1>

          <p className="sidebar-subtitle">
            Transform layouts using AI-powered
            natural language instructions.
          </p>
        </div>

        {/* CHAT WINDOW */}
        <ChatWindow
          messages={messages}
          loading={loading}
        />

        {/* CHAT INPUT */}
        <ChatInput
          onSend={sendMessage}
          loading={loading}
        />
      </div>

      {/* =========================
          RIGHT CONTENT
      ========================= */}
      <div className="main-content">
        {/* WIREFRAME CARD */}
        <div className="glass-card">
          <WireframePreview
            layout={layout}
          />
        </div>

        {/* JSON CARD */}
        <div className="glass-card">
          <JsonViewer layout={layout} />
        </div>
      </div>
    </div>
  )
}