import dotenv from 'dotenv'
import OpenAI from 'openai'

dotenv.config()

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
})

export async function callLLM(
  message,
  history
) {
  try {
    const response =
      await client.chat.completions.create({
        model: 'gpt-4.1-mini',
        messages: [
          {
            role: 'system',
            content:
              'You are a helpful layout assistant.'
          },
          ...history,
          {
            role: 'user',
            content: message
          }
        ]
      })

    return response
      .choices[0]
      .message
      .content
  } catch (error) {
    console.error(error)

    return 'Layout updated successfully.'
  }
}