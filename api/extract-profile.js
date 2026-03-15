const API_KEY = process.env.GEMINI_API_KEY || ''
const BASE_URL = process.env.API_BASE_URL || ''
const MODEL = process.env.MODEL_NAME || 'gemini-2.5-flash'

async function callLLM(messages, systemPrompt) {
  const url = `${BASE_URL}/chat/completions`

  const body = {
    model: MODEL,
    messages: [
      { role: 'system', content: systemPrompt },
      ...messages.map(m => ({
        role: m.role === 'assistant' ? 'assistant' : 'user',
        content: m.content,
      })),
    ],
    temperature: 0.8,
    max_tokens: 1024,
  }

  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${API_KEY}`,
    },
    body: JSON.stringify(body),
  })

  if (!res.ok) {
    const errText = await res.text()
    throw new Error(`API ${res.status}: ${errText}`)
  }

  const data = await res.json()
  return data.choices[0].message.content
}

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
    return res.status(200).end()
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const { conversation, currentProfile } = req.body

    const systemPrompt = `你是一个数据提取助手。分析对话提取用户饮食偏好，只输出JSON，不要其他文字。`

    const extractMsg = [{
      role: 'user',
      content: `分析以下对话，提取用户饮食偏好的新信息。

当前Profile：
${JSON.stringify(currentProfile, null, 2)}

对话内容：
${conversation.map(m => `${m.role}: ${m.content}`).join('\n')}

输出格式（只包含有新信息的字段）：
{"name":"","school":"sysu/scut/gzhu/gdut/gdufe","spiceLevel":"不辣/微辣/中辣/重辣","budget":"","avgBudget":0,"allergies":[],"preferredCuisines":[],"dislikedCuisines":[],"mealTiming":"","eatingSpeed":"","scenes":[],"recentMoods":[],"personalityTraits":[]}

只返回JSON。`
    }]

    const text = await callLLM(extractMsg, systemPrompt)
    const jsonMatch = text.match(/\{[\s\S]*\}/)
    if (jsonMatch) {
      res.json({ updates: JSON.parse(jsonMatch[0]) })
    } else {
      res.json({ updates: {} })
    }
  } catch (error) {
    console.error('Profile extraction error:', error.message)
    res.json({ updates: {} })
  }
}
