import { useState } from 'react'

import initialLayout from '../data/initialLayout.json'

import { sendChatMessage } from '../utils/api'

export function useLayoutAgent() {
  const [layout, setLayout] = useState(initialLayout)

  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: 'Hello! Modify your layout using natural language.'
    }
  ])

  const [loading, setLoading] = useState(false)

  async function sendMessage(text) {
    if (!text.trim()) return

    const userMessage = {
      role: 'user',
      content: text
    }

    setMessages(prev => [...prev, userMessage])

    setLoading(true)

    try {
      const response = await sendChatMessage({
        message: text,
        layout,
        history: messages
      })

      setLayout(response.updatedLayout)

      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          content: response.explanation
        }
      ])
    } catch (error) {
      console.error(error)

      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          content: 'Something went wrong.'
        }
      ])
    } finally {
      setLoading(false)
    }
  }

  return {
    layout,
    messages,
    loading,
    sendMessage
  }
}