import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Send, Sparkles, Users, MapPin, Star, Clock, ChevronRight, Heart } from 'lucide-react'
import { restaurants } from '@/data/restaurants'
import { getProfile, getActiveUser, setActiveUser, clearNewUserData } from '@/lib/profileStore'
import { cn } from '@/lib/utils'

const quickTags = ['赶时间', '想吃辣', '15块搞定', '深夜放毒', '吃得健康', '不想排队']

function RestaurantCard({ restaurant, school }: { restaurant: typeof restaurants[0]; school: string }) {
  const navigate = useNavigate()
  const [liked, setLiked] = useState(false)
  const avg = (
    (restaurant.ratings.taste + restaurant.ratings.portion + restaurant.ratings.value +
      restaurant.ratings.speed + restaurant.ratings.environment) / 5
  ).toFixed(1)

  const aiReasons: Record<string, string> = {
    r01: '你最近常去的奶茶店，下午来一杯正好',
    r02: '赶时间首选——出餐快、价格实惠',
    r03: '经典快餐，便宜大碗不踩雷',
    r04: '煲仔饭锅巴一绝，距上次去已经好几天了',
    r05: '麻辣烫自选搭配，适合想吃辣的你',
    r06: '面条分量足，汤头正宗',
  }

  return (
    <article
      onClick={() => navigate(`/restaurant/${restaurant.id}`)}
      className="group bg-card rounded-2xl border border-border overflow-hidden hover:border-primary/30 hover:shadow-md transition-all cursor-pointer"
    >
      <div className="flex gap-0">
        <div className="relative w-28 sm:w-36 shrink-0 overflow-hidden">
          <img
            src={restaurant.image}
            alt={restaurant.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            style={{ aspectRatio: '1/1' }}
          />
          <button
            onClick={e => { e.stopPropagation(); setLiked(!liked) }}
            className="absolute top-2 right-2 w-7 h-7 rounded-full bg-card/80 backdrop-blur-sm flex items-center justify-center transition-colors hover:bg-card"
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
              <span className="font-medium text-foreground">{restaurant.cuisine}</span>
              <span className="font-semibold text-primary">¥{restaurant.avgPrice}</span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                {restaurant.distance[school]}
              </span>
              <span className="flex items-center gap-1">
                <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                {avg}
              </span>
            </div>
            <div className="flex gap-1.5 flex-wrap mb-2">
              {restaurant.tags.slice(0, 3).map(tag => (
                <span key={tag} className="px-2 py-0.5 rounded-full bg-secondary text-xs text-secondary-foreground">{tag}</span>
              ))}
            </div>
          </div>
          {aiReasons[restaurant.id] && (
            <div className="flex items-start gap-1.5 bg-accent rounded-xl px-3 py-2">
              <Sparkles className="w-3 h-3 text-primary mt-0.5 shrink-0" />
              <p className="text-xs text-accent-foreground leading-relaxed">{aiReasons[restaurant.id]}</p>
            </div>
          )}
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
  const school = profile.school || 'sysu'

  const topRestaurants = restaurants.slice(0, 6)

  const handleSend = () => {
    if (!input.trim()) return
    navigate(`/chat?q=${encodeURIComponent(input.trim())}`)
  }

  const handleTagClick = (tag: string) => {
    navigate(`/chat?q=${encodeURIComponent(tag)}`)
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
      {/* Hero Section */}
      <section className="w-full max-w-5xl mx-auto px-4 sm:px-6 pt-8 pb-6">
        <div className="mb-6">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground mb-1 font-medium">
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
          <p className="mt-2 text-sm text-muted-foreground">
            {profile.name ? 'AI 已记住你的口味偏好，为你量身推荐' : '告诉 AI 你想吃什么，它帮你挑'}
          </p>
        </div>

        {/* Unified Chat Zone */}
        <div className="bg-card rounded-3xl border border-border shadow-sm overflow-hidden">
          <div className="px-5 sm:px-6 pt-5">
            <textarea
              className="w-full resize-none text-[15px] text-foreground bg-transparent placeholder:text-muted-foreground focus:outline-none leading-relaxed"
              placeholder="描述你想吃的，比如「想吃辣的，预算 15 元，走路 10 分钟内到」"
              rows={4}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend() } }}
            />
          </div>

          <div className="px-5 sm:px-6 pb-4 space-y-3">
            {/* Quick starters — inside the chat card */}
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => navigate('/chat?q=随便，帮我决定今天吃什么')}
                className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-accent/60 hover:bg-accent transition-colors text-left group"
              >
                <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/15 transition-colors">
                  <Sparkles className="w-3.5 h-3.5 text-primary" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-foreground leading-snug">随便，帮我决定</p>
                  <p className="text-[11px] text-muted-foreground">AI 推荐最合适的 1 家</p>
                </div>
              </button>
              <button
                onClick={() => navigate('/chat?q=和朋友聚餐，帮我们选个大家都满意的')}
                className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-accent/60 hover:bg-accent transition-colors text-left group"
              >
                <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/15 transition-colors">
                  <Users className="w-3.5 h-3.5 text-primary" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-foreground leading-snug">宿舍组局，一起选</p>
                  <p className="text-[11px] text-muted-foreground">发起群体决策</p>
                </div>
              </button>
            </div>

            {/* Quick tags */}
            <div className="flex flex-wrap gap-1.5">
              {quickTags.map(tag => (
                <button
                  key={tag}
                  onClick={() => handleTagClick(tag)}
                  className="px-2.5 py-1 rounded-full bg-secondary text-[11px] font-medium text-secondary-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
                >
                  {tag}
                </button>
              ))}
            </div>

            {/* Bottom bar */}
            <div className="flex items-center justify-between pt-1 border-t border-border/60">
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Sparkles className="w-3.5 h-3.5 text-primary" />
                <span>AI 对话 · 越聊越懂你</span>
              </div>
              <button
                onClick={handleSend}
                className={cn(
                  'flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all',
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
        </div>
      </section>

      {/* Restaurant List */}
      <section className="w-full max-w-5xl mx-auto px-4 sm:px-6 pb-10">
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
          {topRestaurants.map(r => (
            <RestaurantCard key={r.id} restaurant={r} school={school} />
          ))}
        </div>
      </section>
    </div>
  )
}
