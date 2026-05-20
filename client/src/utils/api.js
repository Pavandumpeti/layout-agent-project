import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:3001/api'
})

export async function sendChatMessage(payload) {
  const response = await api.post('/chat', payload)

  return response.data
}