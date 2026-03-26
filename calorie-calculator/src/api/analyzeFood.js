import Anthropic from '@anthropic-ai/sdk'

const client = new Anthropic({
  apiKey: import.meta.env.VITE_ANTHROPIC_API_KEY,
  dangerouslyAllowBrowser: true,
})

export async function analyzeFood({ description, imageBase64, imageMediaType }) {
  const content = []

  if (imageBase64) {
    content.push({
      type: 'image',
      source: {
        type: 'base64',
        media_type: imageMediaType || 'image/jpeg',
        data: imageBase64,
      },
    })
  }

  const textPrompt = imageBase64
    ? `Analyze this food image${description ? ` and this description: "${description}"` : ''}. Identify each food item visible, estimate portion sizes, and calculate calories. Respond in JSON format only:\n{\n  "items": [\n    { "name": "food name", "portion": "estimated portion", "calories": number }\n  ],\n  "totalCalories": number,\n  "notes": "any relevant notes about the estimate"\n}`
    : `I ate: "${description}". Identify each food item, estimate portion sizes if not specified, and calculate calories. Respond in JSON format only:\n{\n  "items": [\n    { "name": "food name", "portion": "estimated portion", "calories": number }\n  ],\n  "totalCalories": number,\n  "notes": "any relevant notes about the estimate"\n}`

  content.push({ type: 'text', text: textPrompt })

  const message = await client.messages.create({
    model: 'claude-sonnet-4-6',
    max_tokens: 1024,
    messages: [{ role: 'user', content }],
  })

  const raw = message.content[0].text.trim()
  const jsonMatch = raw.match(/\{[\s\S]*\}/)
  if (!jsonMatch) throw new Error('Invalid response from API')
  return JSON.parse(jsonMatch[0])
}
