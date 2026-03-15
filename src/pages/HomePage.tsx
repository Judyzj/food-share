import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Send, Sparkles, Users, ChevronRight, Heart,
  MapPin, Star, Clock, Zap, Flame, Coins, Moon, Leaf
} from 'lucide-react'
import { getProfile, getActiveUser, setActiveUser, clearNewUserData } from '@/lib/profileStore'
import { cn } from '@/lib/utils'

const quickTags = [
  { label: '赶时间', icon: Clock },
  { label: '想吃辣', icon: Flame },
  { label: '15块搞定', icon: Coins },
  { label: '深夜放荒', icon: Moon },
  { label: '吃得健康', icon: Leaf },
  { label: '不想排队', icon: Zap },
]

const mockRestaurants = [
  {
    id: 'r01',
    name: '湘里人家',
    dish: '辣椒炒肉',
    price: 18,
    distance: '300m',
    rating: 4.8,
    time: '约15分钟',
    aiReason: '你最近常去，辣椒炒肉是你的最爱——考试周来份 comfort food 吧',
    imageUrl: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=400&q=80',
    tags: ['辣味', '家常菜'],
    liked: false,
  },
  {
    id: 'r05',
    name: '日日顺煲仔饭',
    dish: '腊味煲仔饭',
    price: 22,
    distance: '150m',
    rating: 4.6,
    time: '约10分钟',
    aiReason: '上次你给了满分好评，"锅巴真的绝"——距上次已经 9 天了',
    imageUrl: 'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=400&q=80',
    tags: ['粤式', '煲仔饭'],
    liked: true,
  },
  {
    id: 'r28',
    name: '重庆小面',
    dish: '豌杂面',
    price: 12,
    distance: '280m',
    rating: 4.5,
    time: '约8分钟',
    aiReason: '你说过豌杂面 YYDS，今天中午去刚好不用排队',
    imageUrl: 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=400&q=80',
    tags: ['面食', '麻辣'],
    liked: false,
  },
]

function RestaurantCard({ restaurant }: { restaurant: typeof mockRestaurants[0] }) {
  const navigate = useNavigate()
  const [liked, setLiked] = useState(restaurant.liked)

  return (
    <article
      onClick={() => navigate(`/restaurant/${restaurant.id}`)}
      className="group bg-card rounded-2xl border border-border overflow-hidden hover:border-primary/30 hover:shadow-md transition-all cursor-pointer"
    >
      <div className="flex">
        <div className="relative w-28 sm:w-36 shrink-0 overflow-hidden">
          <img
            src={restaurant.imageUrl}
            alt={restaurant.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            style={{ aspectRatio: '1/1' }}
          />
          <button
            onClick={e => { e.stopPropagation(); setLiked(!liked) }}
            className="absolute top-2 right-2 w-7 h-7 rounded-full bg-card/80 backdrop-blur-sm flex items-center justify-center transition-colors hover:bg-card"
            aria-label={liked ? '取消收藏' : '收藏'}
          >
            <Heart className={cn('w-3.5 h-3.5 transition-colors', liked ? 'fill-primary text-primary' : 'text-muted-foreground')} />
          </button>
        </div>

        <div className="flex-1 min-w-0 p-4 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-2 mb-1">
              <h3 className="font-semibold text-foreground text-sm sm:text-base leading-tight">{restaurant.name}</h3>
              <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5 group-hover:text-primary transition-colors" />
            </div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground mb-2">
              <span className="font-medium text-foreground">{restaurant.dish}</span>
              <span className="font-semibold text-primary">¥{restaurant.price}</span>
              <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{restaurant.distance}</span>
              <span className="flex items-center gap-1"><Star className="w-3 h-3 fill-amber-400 text-amber-400" />{restaurant.rating}</span>
              <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{restaurant.time}</span>
            </div>
            <div className="flex gap-1.5 flex-wrap mb-2">
              {restaurant.tags.map(tag => (
                <span key={tag} className="px-2 py-0.5 rounded-full bg-secondary text-xs text-secondary-foreground">{tag}</span>
              ))}
            </div>
          </div>
          <div className="flex items-start gap-1.5 bg-accent rounded-xl px-3 py-2">
            <Sparkles className="w-3 h-3 text-primary mt-0.5 shrink-0" />
            <p className="text-xs text-accent-foreground leading-relaxed">{restaurant.aiReason}</p>
          </div>
        </div>
      </div>
    </article>
  )
}

export function HomePage() {
  const navigate = useNavigate()
  const profile = getProfile()
  const activeUser = getActiveUser()
  const [input, setInput] = useState('')
  const [activeTag, setActiveTag] = useState<string | null>(null)

  const handleSend = (text?: string) => {
    const q = (text ?? input).trim()
    if (!q) return
    navigate(`/chat?q=${encodeURIComponent(q)}`)
  }

  const handleTagClick = (tag: string) => {
    const next = activeTag === tag ? null : tag
    setActiveTag(next)
    setInput(next ?? '')
  }

  const handleSwitchUser = () => {
    if (activeUser === 'new') {
      setActiveUser('demo')
    } else {
      setActiveUser('new')
      clearNewUserData()
    }
    window.location.reload()
  }

  const greeting = () => {
    const h = new Date().getHours()
    if (h < 10) return '早上好'
    if (h < 14) return '中午好'
    if (h < 17) return '下午好'
    if (h < 20) return '晚上好'
    return '夜深了'
  }

  return (
    <div>
      {/* Hero */}
      <section className="w-full max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-6">
        <div className="mb-7">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground mb-1">
              {greeting()}，{profile.name || '同学'}
            </p>
            <button
              onClick={handleSwitchUser}
              className="text-xs text-muted-foreground bg-secondary px-2.5 py-1 rounded-full hover:bg-accent transition-colors"
            >
              {activeUser === 'demo' ? '小陈' : '新用户'}
            </button>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground leading-tight text-balance">
            今天想吃点{' '}
            <span className="text-primary">什么</span>？
          </h1>
          <p className="mt-2 text-xs text-muted-foreground/70 font-normal">
            {profile.name ? '已记住你的口味偏好，为你量身推荐' : '告诉 AI 你想吃什么，它帮你挑'}
          </p>
        </div>

        {/* Quick tags — above input */}
        <div className="flex flex-wrap gap-2 mb-3">
          {quickTags.map(({ label, icon: Icon }) => (
            <button
              key={label}
              onClick={() => handleTagClick(label)}
              className={cn(
                'flex items-center gap-1.5 px-3.5 py-2 rounded-full text-sm font-medium transition-all border',
                activeTag === label
                  ? 'bg-primary text-primary-foreground border-primary shadow-sm shadow-primary/20'
                  : 'bg-card text-secondary-foreground border-border hover:border-primary/50 hover:text-primary'
              )}
            >
              <Icon className="w-3.5 h-3.5" />
              {label}
            </button>
          ))}
        </div>

        {/* Input box */}
        <div className="relative bg-card rounded-2xl border border-border shadow-sm overflow-hidden mb-3">
          <textarea
            className="w-full resize-none px-5 pt-4 pb-12 text-sm text-foreground bg-transparent placeholder:text-muted-foreground focus:outline-none leading-relaxed"
            placeholder="或者直接告诉我，比如「想吃辣的，预算15元，步行10分钟内」"
            rows={2}
            value={input}
            onChange={e => {
              setInput(e.target.value)
              if (!e.target.value) setActiveTag(null)
            }}
            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend() } }}
          />
          <div className="absolute bottom-0 left-0 right-0 px-4 pb-3 flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Sparkles className="w-3 h-3 text-primary" />
              <span>AI 对话 · 越聊越懂你</span>
            </div>
            <button
              onClick={() => handleSend()}
              className={cn(
                'flex items-center gap-1.5 px-4 py-1.5 rounded-xl text-sm font-medium transition-all',
                input.trim()
                  ? 'bg-primary text-primary-foreground shadow-sm hover:opacity-90'
                  : 'bg-secondary text-muted-foreground'
              )}
            >
              <Send className="w-3.5 h-3.5" />
              发送
            </button>
          </div>
        </div>

        {/* Quick action cards */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => handleSend('随便，帮我决定今天吃什么')}
            className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-card border border-border hover:border-primary/40 hover:bg-accent/60 transition-all text-left group"
          >
            <div className="w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
              <Sparkles className="w-4 h-4 text-primary" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground leading-tight">随便，帮我决定</p>
              <p className="text-[11px] text-muted-foreground mt-0.5">AI 直接给你推 1 家</p>
            </div>
          </button>
          <button
            onClick={() => handleSend('和朋友聚餐，帮我们选个大家都满意的')}
            className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-card border border-border hover:border-primary/40 hover:bg-accent/60 transition-all text-left group"
          >
            <div className="w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
              <Users className="w-4 h-4 text-primary" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground leading-tight">叫上舍友一起</p>
              <p className="text-[11px] text-muted-foreground mt-0.5">兼顾所有人口味</p>
            </div>
          </button>
        </div>
      </section>

      {/* Restaurant list */}
      <section className="w-full max-w-6xl mx-auto px-4 sm:px-6 pb-10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-primary" />
            <h2 className="text-sm font-semibold text-foreground">AI 猜你想吃</h2>
          </div>
          <button
            onClick={() => navigate('/chat?q=这些都不想吃，帮我换几个')}
            className="flex items-center gap-1 text-xs text-primary font-medium hover:opacity-80 transition-opacity"
          >
            都不想吃？告诉 AI 换几个
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="flex flex-col gap-3">
          {mockRestaurants.map(r => (
            <RestaurantCard key={r.id} restaurant={r} />
          ))}
        </div>
      </section>
    </div>
  )
}
