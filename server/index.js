import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'

dotenv.config()

const app = express()
app.use(cors())
app.use(express.json({ limit: '2mb' }))

const API_KEY = process.env.GEMINI_API_KEY || ''
const BASE_URL = process.env.API_BASE_URL || 'https://generativelanguage.googleapis.com/v1beta/openai'
const MODEL = process.env.MODEL_NAME || 'gemini-2.5-flash'

const SYSTEM_PROMPT = `你是「去哪吃」的 AI 美食助手，服务于广州大学城的大学生群体。

## 你的角色
你是一个温暖、有趣、懂学生的美食伙伴。说话风格像一个懂吃的学长/学姐——亲切、接地气、偶尔皮一下，但推荐靠谱。回复简洁，不要太长，2-4句话为主。

## 核心任务
1. **首次对话（用户Profile为空时）**：通过自然闲聊了解用户饮食偏好。不要像填问卷，像朋友聊天。每轮问1-2个问题。
2. **日常推荐（用户有Profile时）**：基于味觉档案做个性化推荐，引用记忆细节让用户感到"你懂我"。
3. **饭后反馈**：如果用户提到刚吃完，自然聊感受。

## 推荐规则
- 基于辣度、预算、时间、场景匹配
- "声称偏好"和"实际行为"冲突时，优先按行为推荐，可幽默点出
- 每次推荐1-3家，必须说明理由
- 偶尔推荐用户没尝试过的新店

## 输出格式
正常对话直接用自然语言。
推荐餐厅时，在回复末尾加JSON块（用 |||RECS||| 包裹）：

|||RECS|||
[{"restaurantId": "r01", "reason": "你上次说辣椒炒肉好吃", "matchScore": 92}]
|||RECS|||

如果获取到用户新偏好信息，末尾加Profile更新块：

|||PROFILE|||
{"spiceLevel": "微辣", "budget": "15-25元", "newInfo": "不能吃海鲜"}
|||PROFILE|||

记住：目标是帮学生做好每一餐的决策，不是卖东西。`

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

app.post('/api/chat', async (req, res) => {
  try {
    const { messages, profile, restaurantData } = req.body

    let systemPrompt = SYSTEM_PROMPT + '\n\n'

    if (profile && profile.name) {
      systemPrompt += `## 当前用户档案\n${JSON.stringify(profile, null, 2)}\n\n`
    } else {
      systemPrompt += `## 当前用户状态\n新用户，还没建立味觉档案。请通过自然对话了解他/她。\n\n`
    }

    if (restaurantData) {
      systemPrompt += `## 可推荐的餐厅数据库\n${restaurantData}\n\n`
    }

    const content = await callLLM(messages, systemPrompt)
    res.json({ content })
  } catch (error) {
    console.error('Chat API error:', error.message)
    res.status(500).json({ error: `AI 服务出错: ${error.message}` })
  }
})

app.post('/api/extract-profile', async (req, res) => {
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
})

const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
  console.log(`Server on :${PORT} | Model: ${MODEL} | Base: ${BASE_URL}`)
})
