import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowLeft, MapPin, Star, ChevronRight, Ban, X,
  Camera, Flame, TrendingUp, Leaf,
  Calendar, ChevronDown, MessageCircle, Users, Heart, Utensils
} from 'lucide-react'
import { getProfile, getActiveUser } from '@/lib/profileStore'
import { restaurants } from '@/data/restaurants'
import { cn } from '@/lib/utils'

const healthInsights = [
  { icon: Flame, label: '重口味偏多', sub: '近两周辣食占比 70%，偶尔换换清淡？', color: 'text-orange-500', bg: 'bg-orange-50' },
  { icon: Leaf, label: '蔬菜摄入偏少', sub: '上周没有记录到蔬菜为主的餐厅', color: 'text-green-600', bg: 'bg-green-50' },
  { icon: TrendingUp, label: '外出频率稳定', sub: '连续 4 周每周 6-8 次，保持得不错', color: 'text-blue-500', bg: 'bg-blue-50' },
]

const linkedFriends = [
  {
    name: '阿雪', avatar: '雪', avatarBg: 'bg-rose-400', relation: '舍友',
    tagline: '清淡健康 · 轻食探索家',
    spice: '完全不吃辣', budget: '20-35元',
    avoidList: ['辣（完全不吃）', '重油'],
    preferred: ['轻食', '日料', '沙拉'],
    recentFav: '绿野仙踪轻食',
  },
  {
    name: '大壮', avatar: '壮', avatarBg: 'bg-green-500', relation: '同班',
    tagline: '大碗宽面 · 碳水狂魔',
    spice: '中辣', budget: '12-20元',
    avoidList: ['甜食'],
    preferred: ['面食', '快餐', '烧烤'],
    recentFav: '兰州正宗牛肉面',
  },
]

function SectionTitle({ children, action, onAction }: { children: React.ReactNode; action?: string; onAction?: () => void }) {
  return (
    <div className="flex items-baseline justify-between mb-5">
      <h2 className="text-base font-bold text-foreground tracking-tight">{children}</h2>
      {action && (
        <button onClick={onAction} className="text-xs text-primary font-medium flex items-center gap-0.5 hover:underline">
          {action} <ChevronRight className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  )
}

function FriendSheet({ friend, onClose }: { friend: typeof linkedFriends[0]; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md bg-card rounded-t-3xl md:rounded-3xl shadow-2xl overflow-hidden">
        <div className="flex justify-center pt-3 pb-1 md:hidden">
          <div className="w-9 h-1 rounded-full bg-border" />
        </div>
        <div className="px-6 pb-8 pt-4">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <div className={cn('w-12 h-12 rounded-2xl flex items-center justify-center text-lg font-bold text-white', friend.avatarBg)}>
                {friend.avatar}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-base font-bold text-foreground">{friend.name}</span>
                  <span className="text-xs text-muted-foreground bg-secondary px-2 py-0.5 rounded-full">{friend.relation}</span>
                </div>
                <p className="text-xs text-muted-foreground mt-0.5">{friend.tagline}</p>
              </div>
            </div>
            <button onClick={onClose} className="w-7 h-7 flex items-center justify-center rounded-full bg-secondary">
              <X className="w-3.5 h-3.5 text-muted-foreground" />
            </button>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-secondary rounded-xl px-3 py-2.5 text-center">
                <p className="text-[11px] text-muted-foreground">辣度</p>
                <p className="text-xs font-semibold text-foreground mt-0.5">{friend.spice}</p>
              </div>
              <div className="bg-secondary rounded-xl px-3 py-2.5 text-center">
                <p className="text-[11px] text-muted-foreground">预算</p>
                <p className="text-xs font-semibold text-foreground mt-0.5">{friend.budget}</p>
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-foreground mb-2">忌口</p>
              <div className="flex flex-wrap gap-2">
                {friend.avoidList.map(a => (
                  <span key={a} className="flex items-center gap-1 text-xs bg-red-50 text-red-500 border border-red-100 px-2.5 py-1 rounded-full">
                    <Ban className="w-3 h-3" />{a}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-foreground mb-2">偏好菜系</p>
              <div className="flex flex-wrap gap-2">
                {friend.preferred.map(c => (
                  <span key={c} className="px-2.5 py-1 bg-accent text-accent-foreground rounded-full text-xs font-medium">{c}</span>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-foreground mb-2">最近最爱</p>
              <p className="text-xs text-muted-foreground">{friend.recentFav}</p>
            </div>
          </div>

          <div className="mt-5 bg-accent/50 rounded-2xl px-4 py-3 text-xs text-foreground/70 leading-relaxed border border-primary/10">
            <Heart className="w-3.5 h-3.5 text-primary inline mr-1" />
            下次和{friend.name}一起吃，去哪吃会自动兼顾两人口味，推荐你们都满意的店。
          </div>
        </div>
      </div>
    </div>
  )
}

export function ProfilePage() {
  const navigate = useNavigate()
  const profile = getProfile()
  const activeUser = getActiveUser()
  const hasProfile = !!profile.name
  const [expandMemory, setExpandMemory] = useState<number | null>(0)
  const [selectedFriend, setSelectedFriend] = useState<typeof linkedFriends[0] | null>(null)

  if (!hasProfile) {
    return (
      <div className="min-h-screen bg-background">
        <div className="sticky top-0 z-40 bg-background/90 backdrop-blur-md border-b border-border">
          <div className="max-w-5xl mx-auto px-5 sm:px-8 h-14 flex items-center gap-3">
            <button onClick={() => navigate('/')} className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-secondary transition-colors">
              <ArrowLeft className="w-4 h-4" />
            </button>
            <span className="text-sm font-semibold">我的</span>
          </div>
        </div>
        <div className="flex flex-col items-center justify-center min-h-[65vh] text-center px-8">
          <div className="w-16 h-16 bg-secondary rounded-2xl flex items-center justify-center mb-5">
            <Camera className="w-8 h-8 text-muted-foreground" />
          </div>
          <h2 className="text-lg font-bold text-foreground mb-2">味觉档案为空</h2>
          <p className="text-sm text-muted-foreground max-w-xs leading-relaxed mb-6">
            和 AI 聊几句，它就能了解你的口味偏好。聊得越多，推荐越准。
          </p>
          <button onClick={() => navigate('/chat')} className="flex items-center gap-2 bg-primary text-primary-foreground text-sm font-medium px-5 py-2.5 rounded-full hover:opacity-90 transition">
            <MessageCircle className="w-4 h-4" />开始聊天
          </button>
        </div>
      </div>
    )
  }

  const visitImages = profile.visitHistory
    .map(v => restaurants.find(r => r.id === v.restaurantId))
    .filter(Boolean)
    .slice(0, 4)

  const stats = [
    { label: '去过', value: String(new Set(profile.visitHistory.map(v => v.restaurantId)).size) },
    { label: '本月', value: String(profile.visitHistory.filter(v => v.date.startsWith('2026-03')).length) },
    { label: '对话', value: String(profile.conversationCount || 0) },
  ]

  // Compute dining memory data
  const visitCounts: Record<string, { name: string; count: number; img: string }> = {}
  profile.visitHistory.forEach(v => {
    if (!visitCounts[v.restaurantId]) {
      const r = restaurants.find(x => x.id === v.restaurantId)
      visitCounts[v.restaurantId] = { name: v.restaurantName, count: 0, img: r?.image || '' }
    }
    visitCounts[v.restaurantId].count++
  })
  const topVisited = Object.values(visitCounts).sort((a, b) => b.count - a.count).slice(0, 5)
  const maxCount = topVisited[0]?.count || 1

  const cuisineCounts: Record<string, number> = {}
  profile.visitHistory.forEach(v => {
    const r = restaurants.find(x => x.id === v.restaurantId)
    if (r) {
      const cuisine = r.cuisine.split('·')[0]
      cuisineCounts[cuisine] = (cuisineCounts[cuisine] || 0) + 1
    }
  })
  const topCuisines = Object.entries(cuisineCounts).sort((a, b) => b[1] - a[1]).slice(0, 4)
  const totalVisits = profile.visitHistory.length

  const avgRating = totalVisits > 0
    ? (profile.visitHistory.reduce((s, v) => s + v.rating, 0) / totalVisits).toFixed(1)
    : '—'

  const spicyIds = new Set(restaurants.filter(r => ['湘菜', '川菜', '麻辣烫', '麻辣香锅'].some(c => r.cuisine.includes(c))).map(r => r.id))
  const spicyRatio = totalVisits > 0
    ? Math.round((profile.visitHistory.filter(v => spicyIds.has(v.restaurantId)).length / totalVisits) * 100)
    : 0

  const memoryMonths = [
    {
      month: '2026年3月',
      totalMeals: totalVisits,
      avgScore: avgRating,
      spicyPct: spicyRatio,
      topShop: topVisited[0]?.name || '',
      topImg: topVisited[0]?.img || '',
      topCount: topVisited[0]?.count || 0,
      summary: profile.personalityTraits.length > 0
        ? `${profile.personalityTraits[0]}。${profile.personalityTraits[1] || ''}`
        : '数据积累中，继续和 AI 聊天吧',
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <div className="sticky top-0 z-40 bg-background/90 backdrop-blur-md border-b border-border">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 h-14 flex items-center gap-3">
          <button onClick={() => navigate('/')} className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-secondary transition-colors">
            <ArrowLeft className="w-4 h-4" />
          </button>
          <span className="text-sm font-semibold">我的</span>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-5 sm:px-8 py-8">
        {/* Hero Banner */}
        <div className="relative rounded-3xl overflow-hidden h-48 mb-8">
          <div className="grid grid-cols-4 h-full gap-0.5">
            {visitImages.map((r, i) => (
              <div key={i} className="relative overflow-hidden">
                <img src={r!.image} alt={r!.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              </div>
            ))}
            {visitImages.length < 4 && Array.from({ length: 4 - visitImages.length }).map((_, i) => (
              <div key={`empty-${i}`} className="bg-secondary" />
            ))}
          </div>
          <div className="absolute inset-0 flex items-end p-5 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center text-2xl font-bold text-white shadow-lg ring-2 ring-white/30">
                {profile.name?.charAt(0)}
              </div>
              <div>
                <h1 className="text-xl font-bold text-white leading-tight">{profile.name}</h1>
                <p className="text-xs text-white/75 mt-0.5">
                  {profile.spiceLevel && `${profile.spiceLevel}`}
                  {profile.preferredCuisines.length > 0 && ` · ${profile.preferredCuisines.slice(0, 2).join('/')}`}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-8">
          {stats.map(s => (
            <div key={s.label} className="bg-card rounded-2xl border border-border py-4 text-center">
              <p className="text-2xl font-bold text-foreground">{s.value}</p>
              <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Two-column layout */}
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Left column */}
          <div className="lg:w-80 shrink-0 space-y-5">
            {(profile.allergies.length > 0 || profile.dislikedCuisines.length > 0) && (
              <div className="bg-card rounded-2xl border border-border p-5">
                <h3 className="text-sm font-bold mb-3">忌口 / 雷区</h3>
                <div className="flex flex-wrap gap-2">
                  {profile.allergies.map(a => (
                    <span key={a} className="flex items-center gap-1 text-xs bg-red-50 text-red-500 border border-red-100 px-2.5 py-1 rounded-full">
                      <Ban className="w-3 h-3" />{a}
                    </span>
                  ))}
                  {profile.dislikedCuisines.map(c => (
                    <span key={c} className="flex items-center gap-1 text-xs bg-secondary text-muted-foreground px-2.5 py-1 rounded-full">{c}</span>
                  ))}
                </div>
              </div>
            )}

            <div className="bg-card rounded-2xl border border-border p-5">
              <SectionTitle>本月健康洞察</SectionTitle>
              <div className="space-y-3">
                {healthInsights.map(h => (
                  <div key={h.label} className={cn('flex items-start gap-3 rounded-xl p-3', h.bg)}>
                    <h.icon className={cn('w-4 h-4 mt-0.5 shrink-0', h.color)} />
                    <div>
                      <p className="text-xs font-semibold text-foreground">{h.label}</p>
                      <p className="text-[11px] text-muted-foreground mt-0.5 leading-relaxed">{h.sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {profile.personalityTraits.length > 0 && (
              <div className="bg-card rounded-2xl border border-border p-5">
                <SectionTitle>AI 对你的了解</SectionTitle>
                <div className="space-y-2.5">
                  {profile.personalityTraits.map((t, i) => (
                    <div key={i} className="flex gap-2.5 items-start">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                      <p className="text-xs text-muted-foreground leading-relaxed">{t}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right column */}
          <div className="flex-1 min-w-0 space-y-5">
            {/* Dining Memory */}
            <div className="bg-card rounded-2xl border border-border p-5">
              <SectionTitle>饮食记忆</SectionTitle>
              {memoryMonths.map((m, i) => (
                <div key={i} className="space-y-4">
                  {/* Monthly overview header */}
                  <button
                    onClick={() => setExpandMemory(expandMemory === i ? null : i)}
                    className="w-full flex items-center gap-4 p-3 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors text-left"
                  >
                    <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0">
                      <img src={m.topImg} alt={m.topShop} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 text-muted-foreground" />
                        <span className="text-xs font-semibold text-muted-foreground">{m.month}</span>
                      </div>
                      <p className="text-sm font-semibold text-foreground mt-0.5">最爱 {m.topShop}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-lg font-bold text-primary">{m.totalMeals}</p>
                      <p className="text-[10px] text-muted-foreground">次外食</p>
                    </div>
                    <ChevronDown className={cn('w-4 h-4 text-muted-foreground shrink-0 transition-transform', expandMemory === i && 'rotate-180')} />
                  </button>

                  {expandMemory === i && (
                    <div className="space-y-4 animate-in fade-in duration-200">
                      {/* Quick stats row */}
                      <div className="grid grid-cols-3 gap-2">
                        <div className="rounded-xl bg-orange-50 px-3 py-2.5 text-center">
                          <p className="text-sm font-bold text-orange-600">{m.spicyPct}%</p>
                          <p className="text-[10px] text-muted-foreground mt-0.5">辣食占比</p>
                        </div>
                        <div className="rounded-xl bg-amber-50 px-3 py-2.5 text-center">
                          <p className="text-sm font-bold text-amber-600">
                            <Star className="w-3 h-3 fill-amber-500 text-amber-500 inline mr-0.5" />{m.avgScore}
                          </p>
                          <p className="text-[10px] text-muted-foreground mt-0.5">平均评分</p>
                        </div>
                        <div className="rounded-xl bg-blue-50 px-3 py-2.5 text-center">
                          <p className="text-sm font-bold text-blue-600">{topCuisines.length}</p>
                          <p className="text-[10px] text-muted-foreground mt-0.5">涉猎菜系</p>
                        </div>
                      </div>

                      {/* Top restaurants frequency */}
                      <div>
                        <p className="text-xs font-semibold text-foreground mb-3">常去的店</p>
                        <div className="space-y-2.5">
                          {topVisited.map(shop => (
                            <div key={shop.name} className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-lg overflow-hidden shrink-0">
                                <img src={shop.img} alt={shop.name} className="w-full h-full object-cover" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between mb-1">
                                  <span className="text-xs font-medium text-foreground truncate">{shop.name}</span>
                                  <span className="text-[11px] text-primary font-semibold shrink-0 ml-2">{shop.count} 次</span>
                                </div>
                                <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                                  <div
                                    className="h-full bg-primary rounded-full transition-all"
                                    style={{ width: `${(shop.count / maxCount) * 100}%` }}
                                  />
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Cuisine distribution */}
                      <div>
                        <p className="text-xs font-semibold text-foreground mb-2.5">口味分布</p>
                        <div className="flex flex-wrap gap-2">
                          {topCuisines.map(([cuisine, count]) => (
                            <span key={cuisine} className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-secondary rounded-full text-xs">
                              <Utensils className="w-3 h-3 text-primary" />
                              <span className="font-medium text-foreground">{cuisine}</span>
                              <span className="text-muted-foreground">{Math.round((count / totalVisits) * 100)}%</span>
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* AI summary */}
                      <div className="bg-accent/50 rounded-xl px-4 py-3 border border-primary/10">
                        <p className="text-xs text-foreground/70 leading-relaxed">{m.summary}</p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Preferred cuisines */}
            {profile.preferredCuisines.length > 0 && (
              <div className="bg-card rounded-2xl border border-border p-5">
                <SectionTitle>偏好菜系</SectionTitle>
                <div className="flex flex-wrap gap-2">
                  {profile.preferredCuisines.map(c => (
                    <span key={c} className="px-3 py-1.5 bg-accent text-accent-foreground rounded-full text-xs font-medium">{c}</span>
                  ))}
                </div>
              </div>
            )}

            {/* Linked Friends */}
            <div className="bg-card rounded-2xl border border-border p-5">
              <SectionTitle>好友饮食偏好</SectionTitle>
              <p className="text-[11px] text-muted-foreground -mt-3 mb-4">关联朋友的口味，一起吃饭时 AI 帮你们找到都满意的店</p>
              <div className="space-y-2.5">
                {linkedFriends.map(f => (
                  <button
                    key={f.name}
                    onClick={() => setSelectedFriend(f)}
                    className="w-full flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-secondary/50 transition-colors text-left group"
                  >
                    <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold text-white shrink-0', f.avatarBg)}>
                      {f.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-foreground">{f.name}</span>
                        <span className="text-[10px] text-muted-foreground bg-secondary px-1.5 py-0.5 rounded-full">{f.relation}</span>
                      </div>
                      <p className="text-[11px] text-muted-foreground mt-0.5 truncate">{f.tagline}</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors shrink-0" />
                  </button>
                ))}
              </div>
              <button className="w-full mt-3 flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-dashed border-border text-xs text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors">
                <Users className="w-3.5 h-3.5" />
                添加好友
              </button>
            </div>
          </div>
        </div>
      </div>

      {selectedFriend && <FriendSheet friend={selectedFriend} onClose={() => setSelectedFriend(null)} />}
    </div>
  )
}
