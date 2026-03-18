import { useState, useRef, useEffect, useCallback } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Send, RotateCcw, Loader2 } from 'lucide-react'
import type { ChatMessage, RecommendationCard } from '@/data/types'
import { restaurants } from '@/data/restaurants'
import { RestaurantCard } from '@/components/RestaurantCard'
import { getProfile, saveProfile, getChatHistory, saveChatHistory, getActiveUser } from '@/lib/profileStore'
import { cn } from '@/lib/utils'
import { generateMockReply } from '@/lib/mockChat'

const STARTERS = [
  { emoji: '🤔', text: '今天吃什么', query: '帮我想想今天吃什么' },
  { emoji: '🌶️', text: '想吃辣的', query: '想吃辣的，推荐一下' },
  { emoji: '💰', text: '穷学生模式', query: '15块以内能吃什么好的' },
  { emoji: '⏱️', text: '赶时间', query: '赶时间，推荐出餐快的' },
  { emoji: '🧑‍🤝‍🧑', text: '和朋友吃', query: '和朋友聚餐，有什么推荐' },
  { emoji: '🌙', text: '深夜放毒', query: '推荐个夜宵' },
]

export function ChatPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [messages, setMessages] = useState<ChatMessage[]>(() => getChatHistory())
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const endRef = useRef<HTMLDivElement>(null)
  const profileRef = useRef(getProfile())
  const activeUser = getActiveUser()
  const prefillHandled = useRef(false)

  const scroll = useCallback(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  useEffect(() => { scroll() }, [messages, scroll])

  useEffect(() => {
    if (messages.length === 0) {
      const profile = profileRef.current
      const g: ChatMessage = {
        id: 'greeting', role: 'assistant',
        content: profile.name
          ? `${profile.name}，今天想吃什么？`
          : '你好呀 👋 我是你的美食搭子，随便说说想吃什么，或者选一个场景开始~',
        timestamp: Date.now(),
      }
      setMessages([g])
      saveChatHistory([g])
    }
  }, [])

  useEffect(() => {
    const q = searchParams.get('q')
    if (q && !prefillHandled.current) {
      prefillHandled.current = true
      setSearchParams({}, { replace: true })
      setTimeout(() => send(q), 300)
    }
  }, [searchParams])

  const parseResponse = (text: string) => {
    let content = text
    let recs: RecommendationCard[] = []
    const m = text.match(/\|\|\|RECS\|\|\|([\s\S]*?)\|\|\|RECS\|\|\|/)
    if (m) {
      content = content.replace(/\|\|\|RECS\|\|\|[\s\S]*?\|\|\|RECS\|\|\|/, '').trim()
      try { recs = JSON.parse(m[1].trim()) } catch { /* ok */ }
    }
    content = content.replace(/\|\|\|PROFILE\|\|\|[\s\S]*?\|\|\|PROFILE\|\|\|/, '').trim()
    return { content, recs }
  }

  const extractProfile = async (all: ChatMessage[]) => {
    try {
      const current = profileRef.current
      const res = await fetch('/api/extract-profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          conversation: all.slice(-6).map(m => ({ role: m.role, content: m.content })),
          currentProfile: current,
        }),
      })
      const data = await res.json()
      if (data.updates && Object.keys(data.updates).length > 0) {
        const updated = {
          ...current, ...data.updates,
          updatedAt: new Date().toISOString().split('T')[0],
          conversationCount: (current.conversationCount || 0) + 1,
        }
        if (data.updates.allergies) updated.allergies = [...new Set([...current.allergies, ...data.updates.allergies])]
        if (data.updates.preferredCuisines) updated.preferredCuisines = [...new Set([...current.preferredCuisines, ...data.updates.preferredCuisines])]
        if (data.updates.personalityTraits) updated.personalityTraits = [...new Set([...current.personalityTraits, ...data.updates.personalityTraits])]
        saveProfile(updated)
        profileRef.current = updated
      }
    } catch { /* best-effort */ }
  }

  const send = async (text: string) => {
    if (!text.trim() || isLoading) return
    const userMsg: ChatMessage = { id: `u-${Date.now()}`, role: 'user', content: text.trim(), timestamp: Date.now() }

    const currentMessages = messages.length === 0 ? (() => {
      const profile = profileRef.current
      const g: ChatMessage = {
        id: 'greeting', role: 'assistant',
        content: profile.name ? `${profile.name}，今天想吃什么？` : '你好呀 👋',
        timestamp: Date.now(),
      }
      return [g]
    })() : messages

    const next = [...currentMessages, userMsg]
    setMessages(next)
    setInput('')
    setIsLoading(true)

    try {
      const profile = profileRef.current
      const summary = restaurants.map(r =>
        `[${r.id}] ${r.name} | ${r.cuisine} | ¥${r.avgPrice}/人 | ${r.tags.join(' ')} | 口味${r.ratings.taste}/分量${r.ratings.portion}/性价比${r.ratings.value}/速度${r.ratings.speed}/环境${r.ratings.environment} | 场景:${r.scene.join(',')}`
      ).join('\n')

      const apiMessages = next
        .filter(m => m.id !== 'greeting')
        .map(m => ({ role: m.role, content: m.content }))

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: apiMessages,
          profile: activeUser === 'demo' ? profile : (profile.name ? profile : null),
          restaurantData: summary,
        }),
      })
      const data = await res.json()
      if (data.error) throw new Error(data.error)
      const { content, recs } = parseResponse(data.content)
      const aiMsg: ChatMessage = { id: `a-${Date.now()}`, role: 'assistant', content, timestamp: Date.now(), recommendations: recs.length > 0 ? recs : undefined }
      const updated = [...next, aiMsg]
      setMessages(updated)
      saveChatHistory(updated)
      if (activeUser !== 'demo') extractProfile(updated)
    } catch {
      await new Promise(r => setTimeout(r, 800 + Math.random() * 1200))
      const mock = generateMockReply(text.trim(), profileRef.current, next.length)
      const mockMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        content: mock.content,
        timestamp: Date.now(),
        recommendations: mock.recs && mock.recs.length > 0 ? mock.recs : undefined,
      }
      const updated = [...next, mockMsg]
      setMessages(updated)
      saveChatHistory(updated)
    } finally {
      setIsLoading(false)
    }
  }

  const reset = () => {
    const g: ChatMessage = { id: `g-${Date.now()}`, role: 'assistant', content: '好的，重新来！今天想吃什么？', timestamp: Date.now() }
    setMessages([g])
    saveChatHistory([g])
  }

  const showStarters = messages.length <= 1 && !isLoading

  return (
    <div className="max-w-3xl mx-auto flex flex-col" style={{ height: 'calc(100vh - 4rem)' }}>
      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-5 space-y-3">
        {messages.map(msg => (
          <div key={msg.id}>
            <div className={cn('flex', msg.role === 'user' ? 'justify-end' : 'justify-start')}>
              <div className={cn(
                'max-w-[80%] lg:max-w-[70%] text-sm leading-relaxed',
                msg.role === 'user'
                  ? 'bg-primary text-primary-foreground rounded-[20px] rounded-br-md px-4 py-2.5'
                  : 'bg-card text-foreground rounded-[20px] rounded-bl-md px-4 py-2.5 border border-border'
              )}>
                <div className="whitespace-pre-wrap">{msg.content}</div>
              </div>
            </div>
            {msg.recommendations && msg.recommendations.length > 0 && (
              <div className="mt-2 space-y-1.5 max-w-[80%] lg:max-w-[70%]">
                {msg.recommendations.map((rec, i) => {
                  const r = restaurants.find(x => x.id === rec.restaurantId)
                  if (!r) return null
                  return <RestaurantCard key={`${rec.restaurantId}-${i}`} restaurant={r} school={profileRef.current.school || 'sysu'} matchScore={rec.matchScore} matchReason={rec.reason} compact />
                })}
              </div>
            )}
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-card border border-border rounded-[20px] rounded-bl-md px-4 py-2.5 flex items-center gap-2">
              <Loader2 className="w-3.5 h-3.5 text-muted-foreground animate-spin" />
              <span className="text-sm text-muted-foreground">思考中</span>
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      {/* Starters */}
      {showStarters && (
        <div className="px-4 sm:px-6 pb-3">
          <p className="text-xs text-muted-foreground mb-2">快速开始</p>
          <div className="grid grid-cols-3 lg:grid-cols-6 gap-2">
            {STARTERS.map(s => (
              <button
                key={s.text}
                onClick={() => send(s.query)}
                className="bg-secondary rounded-xl px-3 py-2.5 text-left hover:bg-accent transition group"
              >
                <span className="text-[16px] block mb-0.5">{s.emoji}</span>
                <span className="text-xs font-medium text-foreground group-hover:text-primary transition-colors">{s.text}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="border-t border-border bg-card/80 backdrop-blur-xl px-4 sm:px-6 py-3">
        <div className="flex items-end gap-2">
          <button onClick={reset} className="flex-shrink-0 w-9 h-9 flex items-center justify-center text-muted-foreground hover:text-foreground transition rounded-xl" title="重来">
            <RotateCcw className="w-4 h-4" />
          </button>
          <textarea
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(input) } }}
            placeholder="说说你想吃什么..."
            rows={1}
            className="flex-1 resize-none bg-background border border-border rounded-2xl px-4 py-2.5 text-sm outline-none focus:border-ring transition min-h-[42px] max-h-[120px]"
            onInput={e => { const t = e.target as HTMLTextAreaElement; t.style.height = 'auto'; t.style.height = Math.min(t.scrollHeight, 120) + 'px' }}
          />
          <button
            onClick={() => send(input)}
            disabled={!input.trim() || isLoading}
            className={cn(
              'flex-shrink-0 w-9 h-9 flex items-center justify-center rounded-xl transition',
              input.trim() && !isLoading ? 'bg-primary text-primary-foreground' : 'bg-secondary text-muted-foreground'
            )}
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
