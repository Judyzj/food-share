import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowLeft, MapPin, Star, ChevronRight, Ban, X,
  Check, Flame, Leaf, TrendingUp, Calendar, Trophy,
  ChevronDown, ChevronUp, Heart, PenLine, Camera, MessageCircle
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { getProfile, getActiveUser } from '@/lib/profileStore'

/* ─── types ─── */
interface Visit {
  name: string
  category: string
  note: string
  rating: number
  date: string
  checkins: number
  img: string
  reviewed?: boolean
}

/* ─── mock data ─── */
const myProfile = {
  name: '小陈',
  avatar: '陈',
  tagline: '无辣不欢 · 煲仔饭真爱粉',
  avoidList: ['海鲜过敏', '日料'],
  points: 480,
  stamps: 6,
  stampsTotal: 8,
  stats: [
    { label: '吃过', value: '23' },
    { label: '本月', value: '7' },
    { label: '点评', value: '12' },
  ],
  recentVisits: [
    { name: '湘里人家', category: '湘菜', note: '辣椒炒肉一如既往，但今天有点咸', rating: 4.5, date: '03/12', checkins: 2, img: 'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=400&q=80', reviewed: true },
    { name: '日日顺煲仔饭', category: '粤菜·煲仔饭', note: '锅巴真的绝！等了 20 分钟但值了', rating: 5, date: '03/11', checkins: 2, img: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&q=80', reviewed: true },
    { name: '黄焖鸡米饭', category: '快餐', note: '赶时间的选择', rating: 4, date: '03/10', checkins: 1, img: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=400&q=80', reviewed: false },
    { name: '兰州正宗牛肉面', category: '面食', note: '汤头不错但面少了点', rating: 4, date: '03/09', checkins: 1, img: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&q=80', reviewed: false },
    { name: '螺蛳粉', category: '粉面', note: '加辣加臭，爽！', rating: 4.5, date: '03/08', checkins: 1, img: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&q=80', reviewed: true },
    { name: '麻辣香锅', category: '快餐', note: '和室友一起，中辣刚好', rating: 4, date: '03/07', checkins: 1, img: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400&q=80', reviewed: false },
  ] as Visit[],
}

const memory = {
  month: '2026年3月',
  topShop: '日日顺煲仔饭',
  topImg: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=800&q=80',
  count: 7,
  highlight: '"锅巴真的绝！等了 20 分钟但值了"',
  summary: '这个月你最爱日日顺，连续打卡 2 次。辣椒炒肉还是你的心头好，但近期口味偏重，偶尔换清淡会更好。',
  healthNote: '辣食占比偏高，建议下周穿插一次轻食或蔬菜为主的餐厅。',
}

const friends = [
  {
    name: '阿雪', avatar: '雪', avatarBg: 'bg-rose-400', relation: '舍友',
    tagline: '清淡健康 · 不吃辣',
    avoid: ['辣', '重油'],
    recentVisits: [
      { name: '绿野仙踪轻食', img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=200&q=80', rating: 4.8 },
      { name: '沙拉星球', img: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=200&q=80', rating: 4 },
    ],
    compat: '下次一起吃，去哪吃会自动兼顾你们俩的口味。',
  },
  {
    name: '大壮', avatar: '壮', avatarBg: 'bg-sky-500', relation: '同班',
    tagline: '大碗宽面 · 碳水狂魔',
    avoid: ['甜食'],
    recentVisits: [
      { name: '兰州正宗牛肉面', img: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=200&q=80', rating: 4 },
      { name: '麻辣香锅', img: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=200&q=80', rating: 4.5 },
    ],
    compat: '和大壮一起去，重口味都满足，推荐周边麻辣馆子。',
  },
]

const coupons = [
  { shop: '日日顺煲仔饭', desc: '消费满 25 减 5 元', tag: '专属', expire: '3/20 到期', used: false, img: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=300&q=80' },
  { shop: '辣婆婆冒菜', desc: '新店开业 8 折优惠', tag: '新店', expire: '3/18 到期', used: false, img: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=300&q=80' },
  { shop: '湘里人家', desc: '老顾客专属 9 折', tag: '常客', expire: '3/25 到期', used: true, img: 'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=300&q=80' },
]

const healthInsights = [
  { icon: Flame, label: '重口味偏多', sub: '近两周辣食占比 70%', color: 'text-orange-500', bg: 'bg-orange-50', border: 'border-orange-100' },
  { icon: Leaf, label: '蔬菜摄入偏少', sub: '上周无蔬菜为主的记录', color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-100' },
  { icon: TrendingUp, label: '外出频率稳定', sub: '连续 4 周每周 6–8 次', color: 'text-blue-500', bg: 'bg-blue-50', border: 'border-blue-100' },
]

/* ─── helpers ─── */
function StarRating({ rating, size = 'sm' }: { rating: number; size?: 'sm' | 'md' }) {
  return (
    <span className={cn('flex items-center gap-0.5 font-semibold text-primary', size === 'md' ? 'text-sm' : 'text-xs')}>
      <Star className={cn('fill-primary stroke-none', size === 'md' ? 'w-3.5 h-3.5' : 'w-3 h-3')} />
      {rating}
    </span>
  )
}

/* ─── Friend Sheet ─── */
function FriendSheet({ friend, onClose }: { friend: typeof friends[0]; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-lg bg-card rounded-t-3xl shadow-2xl overflow-hidden mx-auto">
        <div className="flex justify-center pt-3 pb-0">
          <div className="w-10 h-1 rounded-full bg-border" />
        </div>
        <div className="px-6 pb-8 pt-4">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <div className={cn('w-12 h-12 rounded-2xl flex items-center justify-center text-lg font-bold text-white', friend.avatarBg)}>
                {friend.avatar}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-base font-bold">{friend.name}</span>
                  <span className="text-xs text-muted-foreground bg-secondary px-2 py-0.5 rounded-full">{friend.relation}</span>
                </div>
                <p className="text-xs text-muted-foreground mt-0.5">{friend.tagline}</p>
              </div>
            </div>
            <button onClick={onClose} className="w-7 h-7 flex items-center justify-center rounded-full bg-secondary">
              <X className="w-3.5 h-3.5 text-muted-foreground" />
            </button>
          </div>
          <div className="flex gap-2 mb-5">
            {friend.avoid.map(a => (
              <span key={a} className="flex items-center gap-1 text-xs bg-red-50 text-red-500 border border-red-100 px-2.5 py-1 rounded-full">
                <Ban className="w-3 h-3" />{a}
              </span>
            ))}
          </div>
          <div className="flex gap-3 mb-5">
            {friend.recentVisits.map(r => (
              <div key={r.name} className="flex-1 rounded-2xl overflow-hidden border border-border">
                <img src={r.img} alt={r.name} className="w-full h-24 object-cover" />
                <div className="px-3 py-2 flex items-center justify-between">
                  <p className="text-xs font-semibold truncate flex-1">{r.name}</p>
                  <StarRating rating={r.rating} />
                </div>
              </div>
            ))}
          </div>
          <div className="bg-accent/60 rounded-2xl px-4 py-3 text-xs text-foreground/70 leading-relaxed border border-primary/10 flex items-start gap-2">
            <Heart className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
            {friend.compat}
          </div>
        </div>
      </div>
    </div>
  )
}

/* ─── Review Modal ─── */
function ReviewModal({ visit, onClose, onSubmit }: { visit: Visit; onClose: () => void; onSubmit: (note: string) => void }) {
  const [text, setText] = useState('')
  const [rating, setRating] = useState(visit.rating)
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-lg bg-card rounded-t-3xl shadow-2xl mx-auto">
        <div className="flex justify-center pt-3">
          <div className="w-10 h-1 rounded-full bg-border" />
        </div>
        <div className="px-6 pb-8 pt-4">
          <div className="flex items-center gap-3 mb-5">
            <img src={visit.img} alt={visit.name} className="w-12 h-12 rounded-xl object-cover" />
            <div>
              <p className="font-bold text-sm">{visit.name}</p>
              <p className="text-xs text-muted-foreground">{visit.category} · {visit.date}</p>
            </div>
          </div>
          <div className="flex items-center gap-1 mb-4">
            {[1, 2, 3, 4, 5].map(s => (
              <button key={s} onClick={() => setRating(s)}>
                <Star className={cn('w-6 h-6 transition-colors', s <= rating ? 'fill-primary stroke-none' : 'stroke-muted-foreground fill-none')} />
              </button>
            ))}
            <span className="ml-2 text-sm text-muted-foreground">{rating} 分</span>
          </div>
          <textarea
            value={text}
            onChange={e => setText(e.target.value)}
            placeholder="今天吃得怎么样？写下来，帮未来的你做决定……"
            className="w-full h-28 resize-none rounded-2xl bg-secondary border border-border px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 leading-relaxed"
          />
          <div className="flex items-center justify-between mt-2 mb-4">
            <span className="text-xs text-muted-foreground">写点评得 +10 积分</span>
            <span className="text-xs text-muted-foreground">{text.length}/200</span>
          </div>
          <button
            onClick={() => { if (text.trim()) onSubmit(text) }}
            disabled={!text.trim()}
            className={cn(
              'w-full py-3 rounded-2xl text-sm font-bold transition-all',
              text.trim() ? 'bg-primary text-white hover:opacity-90 active:scale-[0.98]' : 'bg-muted text-muted-foreground cursor-not-allowed'
            )}
          >
            发布点评
          </button>
        </div>
      </div>
    </div>
  )
}

/* ─── main ─── */
export function ProfilePage() {
  const navigate = useNavigate()
  const profile = getProfile()
  const activeUser = getActiveUser()
  const hasProfile = !!profile.name

  const [activeFriend, setActiveFriend] = useState<typeof friends[0] | null>(null)
  const [claimedCoupons, setClaimedCoupons] = useState<Record<number, boolean>>({})
  const [showAllVisits, setShowAllVisits] = useState(false)
  const [reviewTarget, setReviewTarget] = useState<Visit | null>(null)
  const [reviewedMap, setReviewedMap] = useState<Record<string, string>>({})
  const [memoryExpanded, setMemoryExpanded] = useState(false)
  const [activeStat, setActiveStat] = useState<string | null>(null)

  const p = myProfile
  const visibleVisits = showAllVisits ? p.recentVisits : p.recentVisits.slice(0, 4)

  if (!hasProfile && activeUser === 'new') {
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

  const statContent: Record<string, React.ReactNode> = {
    '吃过': (
      <div className="px-5 pt-4 pb-6">
        <p className="text-xs text-muted-foreground mb-4">累计去过 <span className="text-foreground font-bold">23</span> 家不同餐厅</p>
        <div className="grid grid-cols-2 gap-3">
          {['湘菜 7 次', '粤菜 5 次', '面食 4 次', '快餐 4 次', '粉面 3 次'].map(t => (
            <div key={t} className="flex items-center gap-2 bg-secondary rounded-xl px-3 py-2">
              <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
              <span className="text-xs text-foreground">{t}</span>
            </div>
          ))}
        </div>
      </div>
    ),
    '本月': (
      <div className="px-5 pt-4 pb-6">
        <p className="text-xs text-muted-foreground mb-4">3 月共出去吃了 <span className="text-foreground font-bold">7</span> 次</p>
        <div className="space-y-2">
          {p.recentVisits.slice(0, 5).map(v => (
            <div key={v.name} className="flex items-center gap-3 bg-secondary rounded-xl px-3 py-2.5">
              <img src={v.img} alt={v.name} className="w-8 h-8 rounded-lg object-cover shrink-0" />
              <span className="text-xs font-medium flex-1 truncate">{v.name}</span>
              <span className="text-[11px] text-muted-foreground">{v.date}</span>
              <StarRating rating={v.rating} />
            </div>
          ))}
        </div>
      </div>
    ),
    '点评': (
      <div className="px-5 pt-4 pb-6">
        <p className="text-xs text-muted-foreground mb-4">已点评 <span className="text-foreground font-bold">12</span> 次，获得 120 积分</p>
        <div className="space-y-2">
          {p.recentVisits.filter(v => v.reviewed).map(v => (
            <div key={v.name} className="bg-secondary rounded-xl px-4 py-3">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-semibold">{v.name}</span>
                <StarRating rating={v.rating} />
              </div>
              <p className="text-[11px] text-muted-foreground italic">"{v.note}"</p>
            </div>
          ))}
          <div className="mt-3 text-center">
            <span className="text-xs text-primary">还有 11 条未点评餐厅，写点评得积分 →</span>
          </div>
        </div>
      </div>
    ),
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="sticky top-0 z-40 bg-background/90 backdrop-blur-md border-b border-border">
        <div className="max-w-3xl mx-auto px-5 h-14 flex items-center gap-3">
          <button onClick={() => navigate('/')} className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-secondary transition-colors" aria-label="返回">
            <ArrowLeft className="w-4 h-4" />
          </button>
          <span className="text-sm font-semibold">我的档案</span>
        </div>
      </div>

      <div className="max-w-3xl mx-auto pb-20">
        {/* Hero mosaic */}
        <div className="relative h-52 overflow-hidden">
          <div className="grid grid-cols-4 h-full">
            {p.recentVisits.slice(0, 4).map((v, i) => (
              <div key={v.name} className={`relative overflow-hidden ${i > 0 ? 'border-l-2 border-background' : ''}`}>
                <img src={v.img} alt={v.name} className="w-full h-full object-cover scale-105" />
              </div>
            ))}
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/5 to-black/50" />
          <div className="absolute bottom-0 left-0 right-0 px-5 pb-4 flex items-end justify-between">
            <div className="flex items-end gap-3">
              <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center text-2xl font-bold text-white shadow-xl ring-2 ring-white/25 shrink-0">
                {p.avatar}
              </div>
              <div className="pb-0.5">
                <h1 className="text-lg font-bold text-white leading-tight drop-shadow-sm">{p.name}</h1>
                <p className="text-xs text-white/70 mt-0.5">{p.tagline}</p>
              </div>
            </div>
            <div className="flex flex-col gap-1.5 items-end pb-0.5">
              {p.avoidList.map(a => (
                <span key={a} className="flex items-center gap-1 text-[11px] bg-black/40 backdrop-blur-sm text-white/90 border border-white/20 px-2.5 py-1 rounded-full font-medium">
                  <Ban className="w-2.5 h-2.5 text-red-300" />{a}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Clickable stats */}
        <div className="bg-card border-b border-border">
          <div className="grid grid-cols-3 divide-x divide-border">
            {p.stats.map(s => (
              <button
                key={s.label}
                onClick={() => setActiveStat(activeStat === s.label ? null : s.label)}
                className={cn('py-4 text-center transition-colors', activeStat === s.label ? 'bg-primary/5' : 'hover:bg-secondary/60')}
              >
                <p className={cn('text-2xl font-bold transition-colors', activeStat === s.label ? 'text-primary' : 'text-foreground')}>{s.value}</p>
                <p className={cn('text-[11px] mt-0.5 tracking-wide transition-colors', activeStat === s.label ? 'text-primary' : 'text-muted-foreground')}>{s.label}</p>
                <div className={cn('mt-2 mx-auto h-0.5 w-6 rounded-full transition-all', activeStat === s.label ? 'bg-primary' : 'bg-transparent')} />
              </button>
            ))}
          </div>
          {activeStat && (
            <div className="border-t border-border animate-in slide-in-from-top-2 duration-200">
              {statContent[activeStat]}
            </div>
          )}
        </div>

        <div className="px-5 pt-8 space-y-10">

          {/* 1. 本月记忆 */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-primary" />
                <h2 className="text-base font-bold">本月记忆</h2>
              </div>
              <span className="text-xs text-muted-foreground">{memory.month}</span>
            </div>
            <div className="rounded-3xl overflow-hidden border border-border bg-card shadow-sm">
              <div className="relative h-44 overflow-hidden">
                <img src={memory.topImg} alt={memory.topShop} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 px-5 pb-4">
                  <p className="text-white text-base font-bold">{memory.topShop}</p>
                  <p className="text-white/70 text-xs mt-1 leading-relaxed italic">{memory.highlight}</p>
                </div>
                <div className="absolute top-4 right-4 bg-primary/90 backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded-full">
                  本月吃了 {memory.count} 次
                </div>
              </div>
              <button
                onClick={() => setMemoryExpanded(!memoryExpanded)}
                className="w-full px-5 py-3.5 flex items-center justify-between hover:bg-secondary/40 transition-colors text-left"
              >
                <span className="text-xs text-muted-foreground leading-relaxed line-clamp-1">{memory.summary}</span>
                {memoryExpanded
                  ? <ChevronUp className="w-4 h-4 text-muted-foreground shrink-0 ml-3" />
                  : <ChevronDown className="w-4 h-4 text-muted-foreground shrink-0 ml-3" />
                }
              </button>
              {memoryExpanded && (
                <div className="px-5 pb-4 space-y-3 border-t border-border">
                  <p className="text-xs text-muted-foreground leading-relaxed pt-3">{memory.summary}</p>
                  <div className="flex items-start gap-2.5 bg-amber-50 border border-amber-100 rounded-2xl px-4 py-3">
                    <Leaf className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                    <p className="text-xs text-amber-700 leading-relaxed">{memory.healthNote}</p>
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* 2. 身边的人 */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Heart className="w-4 h-4 text-primary" />
                <h2 className="text-base font-bold">身边的人</h2>
              </div>
              <button className="text-xs text-primary flex items-center gap-0.5">
                添加好友 <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {friends.map(f => (
                <button
                  key={f.name}
                  onClick={() => setActiveFriend(f)}
                  className="flex items-center gap-3 bg-card border border-border rounded-2xl px-4 py-3.5 hover:border-primary/40 hover:shadow-sm transition-all text-left"
                >
                  <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold text-white shrink-0', f.avatarBg)}>
                    {f.avatar}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <span className="text-sm font-semibold truncate">{f.name}</span>
                      <span className="text-[10px] text-muted-foreground bg-secondary px-1.5 py-0.5 rounded-full shrink-0">{f.relation}</span>
                    </div>
                    <p className="text-xs text-muted-foreground truncate">{f.tagline}</p>
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* 3. 吃过的 */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary" />
                <h2 className="text-base font-bold">吃过的</h2>
              </div>
              <button onClick={() => setShowAllVisits(!showAllVisits)} className="text-xs text-primary flex items-center gap-0.5">
                {showAllVisits ? '收起' : '全部记录'} <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="space-y-2">
              {visibleVisits.map((v, i) => {
                const isReviewed = v.reviewed || !!reviewedMap[v.name]
                const reviewNote = reviewedMap[v.name] || (v.reviewed ? v.note : '')
                return (
                  <div key={i} className="flex items-center gap-3.5 bg-card border border-border rounded-2xl p-3.5 hover:border-primary/25 transition-colors group">
                    <div className="shrink-0 w-[60px] h-[60px] rounded-xl overflow-hidden">
                      <img src={v.img} alt={v.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-sm font-semibold truncate">{v.name}</span>
                        {v.checkins > 1 && (
                          <span className="shrink-0 text-[10px] bg-primary/10 text-primary px-1.5 py-0.5 rounded-full font-medium">×{v.checkins}</span>
                        )}
                      </div>
                      <div className="flex items-center gap-1 mb-1">
                        <MapPin className="w-3 h-3 text-muted-foreground shrink-0" />
                        <span className="text-[11px] text-muted-foreground">{v.category}</span>
                      </div>
                      {isReviewed && reviewNote && (
                        <p className="text-[11px] text-muted-foreground italic truncate">"{reviewNote}"</p>
                      )}
                    </div>
                    <div className="shrink-0 flex flex-col items-end gap-1.5">
                      <StarRating rating={v.rating} />
                      <span className="text-[10px] text-muted-foreground">{v.date}</span>
                      {!isReviewed ? (
                        <button
                          onClick={() => setReviewTarget(v)}
                          className="flex items-center gap-0.5 text-[10px] text-primary font-semibold bg-primary/10 hover:bg-primary/20 px-2 py-0.5 rounded-full transition-colors"
                        >
                          <PenLine className="w-2.5 h-2.5" />写点评
                        </button>
                      ) : (
                        <span className="flex items-center gap-0.5 text-[10px] text-emerald-600">
                          <Check className="w-2.5 h-2.5" />已点评
                        </span>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </section>

          {/* 4. 积分 & 优惠 */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Trophy className="w-4 h-4 text-amber-500" />
                <h2 className="text-base font-bold">积分 & 专属优惠</h2>
              </div>
              <span className="text-sm font-bold text-primary">{p.points} 积分</span>
            </div>
            <div className="bg-card border border-border rounded-3xl p-5 mb-4">
              <div className="flex gap-2 mb-3">
                {Array.from({ length: p.stampsTotal }).map((_, i) => (
                  <div key={i} className={cn('flex-1 aspect-square rounded-xl flex items-center justify-center transition-all', i < p.stamps ? 'bg-primary shadow-sm' : 'bg-muted border border-dashed border-border')}>
                    {i < p.stamps && <Check className="w-3.5 h-3.5 text-white" />}
                  </div>
                ))}
              </div>
              <p className="text-xs text-muted-foreground mb-4">
                再集 <span className="text-primary font-bold">{p.stampsTotal - p.stamps}</span> 章可兑换一份免费小食
              </p>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { act: '写点评', pts: '+10', sub: '积分' },
                  { act: '打卡到店', pts: '+5', sub: '积分' },
                  { act: '邀请好友', pts: '+50', sub: '积分' },
                ].map(item => (
                  <div key={item.act} className="bg-secondary rounded-2xl py-2.5 text-center">
                    <p className="text-sm font-bold text-primary">{item.pts}<span className="text-[10px] font-normal"> {item.sub}</span></p>
                    <p className="text-[10px] text-muted-foreground mt-0.5">{item.act}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {coupons.map((c, i) => (
                <div key={i} className={cn('rounded-2xl overflow-hidden border border-border bg-card', c.used && 'opacity-50')}>
                  <div className="relative h-[72px] overflow-hidden">
                    <img src={c.img} alt={c.shop} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent" />
                    <span className="absolute top-2 left-2 bg-primary text-white text-[10px] font-bold px-1.5 py-0.5 rounded-md">{c.tag}</span>
                    <p className="absolute bottom-2 left-2 text-white text-[10px] font-semibold drop-shadow truncate right-2">{c.shop}</p>
                  </div>
                  <div className="px-2.5 py-2">
                    <p className="text-[11px] font-medium text-foreground leading-snug mb-1.5">{c.desc}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] text-muted-foreground">{c.expire}</span>
                      <button
                        onClick={() => setClaimedCoupons(prev => ({ ...prev, [i]: true }))}
                        disabled={c.used || !!claimedCoupons[i]}
                        className={cn(
                          'text-[10px] font-semibold px-2 py-0.5 rounded-lg transition-all',
                          (c.used || claimedCoupons[i])
                            ? 'bg-muted text-muted-foreground cursor-not-allowed'
                            : 'bg-primary text-white hover:opacity-90 active:scale-95'
                        )}
                      >
                        {c.used ? '已使用' : claimedCoupons[i] ? '已领' : '领取'}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 5. 健康洞察 */}
          <section className="pb-4">
            <div className="flex items-center gap-2 mb-4">
              <Leaf className="w-4 h-4 text-emerald-500" />
              <h2 className="text-base font-bold">健康洞察</h2>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {healthInsights.map(h => (
                <div key={h.label} className={cn('rounded-2xl p-4 border', h.bg, h.border)}>
                  <h.icon className={cn('w-5 h-5 mb-2.5', h.color)} />
                  <p className="text-xs font-semibold text-foreground leading-snug mb-1">{h.label}</p>
                  <p className="text-[10px] text-muted-foreground leading-relaxed">{h.sub}</p>
                </div>
              ))}
            </div>
          </section>

        </div>
      </div>

      {activeFriend && <FriendSheet friend={activeFriend} onClose={() => setActiveFriend(null)} />}
      {reviewTarget && (
        <ReviewModal
          visit={reviewTarget}
          onClose={() => setReviewTarget(null)}
          onSubmit={note => {
            setReviewedMap(prev => ({ ...prev, [reviewTarget.name]: note }))
            setReviewTarget(null)
          }}
        />
      )}
    </div>
  )
}
