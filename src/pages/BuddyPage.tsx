import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  MapPin, Clock, Users, Plus, Check, ChevronRight,
  Utensils, Sun, Moon, X, Sparkles
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { getProfile } from '@/lib/profileStore'

type TimeSlot = '午饭' | '晚饭' | '夜宵'

interface BuddyCard {
  id: string
  user: string
  avatar: string
  avatarBg: string
  school: string
  restaurant: string
  restaurantId: string
  time: string
  timeSlot: TimeSlot
  spotsTotal: number
  spotsTaken: number
  tags: string[]
  note: string
  postedAgo: string
  joinedAvatars: { char: string; bg: string }[]
}

const mockBuddies: BuddyCard[] = [
  {
    id: 'b1', user: '大壮', avatar: '壮', avatarBg: 'bg-sky-500', school: '中大',
    restaurant: '湘里人家', restaurantId: 'r01',
    time: '今天 12:15', timeSlot: '午饭', spotsTotal: 3, spotsTaken: 1,
    tags: ['辣椒炒肉', '拼桌AA'],
    note: '中辣够吗？不够我们加',
    postedAgo: '3分钟前',
    joinedAvatars: [{ char: '壮', bg: 'bg-sky-500' }],
  },
  {
    id: 'b2', user: '阿雪', avatar: '雪', avatarBg: 'bg-rose-400', school: '华工',
    restaurant: '素心坊', restaurantId: 'r19',
    time: '今天 12:00', timeSlot: '午饭', spotsTotal: 2, spotsTaken: 1,
    tags: ['轻食', '安静聊天'],
    note: '减脂期想找个饭搭子互相监督~',
    postedAgo: '8分钟前',
    joinedAvatars: [{ char: '雪', bg: 'bg-rose-400' }],
  },
  {
    id: 'b3', user: '小李', avatar: '李', avatarBg: 'bg-blue-400', school: '中大',
    restaurant: '成都串串香·小郡肝', restaurantId: 'r04',
    time: '今天 18:30', timeSlot: '晚饭', spotsTotal: 4, spotsTaken: 2,
    tags: ['串串', '人越多越热闹'],
    note: '期中考完了！出来搓一顿',
    postedAgo: '15分钟前',
    joinedAvatars: [{ char: '李', bg: 'bg-blue-400' }, { char: '萌', bg: 'bg-violet-400' }],
  },
  {
    id: 'b4', user: '晓萌', avatar: '萌', avatarBg: 'bg-violet-400', school: '广大',
    restaurant: '烧烤兄弟·露天档', restaurantId: 'r26',
    time: '今天 21:00', timeSlot: '夜宵', spotsTotal: 4, spotsTaken: 1,
    tags: ['烧烤', '啤酒', '露天'],
    note: '周五晚上不嗨一下说不过去吧',
    postedAgo: '22分钟前',
    joinedAvatars: [{ char: '萌', bg: 'bg-violet-400' }],
  },
  {
    id: 'b5', user: '阿杰', avatar: '杰', avatarBg: 'bg-emerald-500', school: '中大',
    restaurant: '日日顺煲仔饭', restaurantId: 'r05',
    time: '今天 12:30', timeSlot: '午饭', spotsTotal: 2, spotsTaken: 1,
    tags: ['煲仔饭', '一起等不无聊'],
    note: '一个人等20分钟太难熬了，求个搭子',
    postedAgo: '30分钟前',
    joinedAvatars: [{ char: '杰', bg: 'bg-emerald-500' }],
  },
]

const timeFilters: { label: string; value: TimeSlot | 'all'; icon: typeof Sun }[] = [
  { label: '全部', value: 'all', icon: Utensils },
  { label: '午饭', value: '午饭', icon: Sun },
  { label: '晚饭', value: '晚饭', icon: Utensils },
  { label: '夜宵', value: '夜宵', icon: Moon },
]

function CreateSheet({ onClose }: { onClose: () => void }) {
  const [step] = useState(0)
  const restaurants = ['湘里人家', '日日顺煲仔饭', '重庆小面', '麻辣香锅', '兰州牛肉面', '黄焖鸡米饭']
  const times = ['今天 12:00', '今天 12:15', '今天 12:30', '今天 18:00', '今天 18:30', '今天 21:00']
  const [selected, setSelected] = useState({ restaurant: '', time: '', spots: 2, note: '' })

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-lg bg-card rounded-t-3xl shadow-2xl mx-auto">
        <div className="flex justify-center pt-3"><div className="w-10 h-1 rounded-full bg-border" /></div>
        <div className="px-6 pb-8 pt-4">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-base font-bold">发起拼饭</h3>
            <button onClick={onClose} className="w-7 h-7 rounded-full bg-secondary flex items-center justify-center"><X className="w-3.5 h-3.5 text-muted-foreground" /></button>
          </div>

          {step === 0 && (
            <div className="space-y-5">
              <div>
                <p className="text-xs text-muted-foreground mb-2.5 font-medium">去哪吃？</p>
                <div className="flex flex-wrap gap-2">
                  {restaurants.map(r => (
                    <button key={r} onClick={() => setSelected(p => ({ ...p, restaurant: r }))} className={cn('px-3.5 py-2 rounded-xl text-xs font-medium border transition-all', selected.restaurant === r ? 'bg-primary text-white border-primary' : 'bg-secondary border-border hover:border-primary/40')}>
                      {r}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-2.5 font-medium">什么时候？</p>
                <div className="flex flex-wrap gap-2">
                  {times.map(t => (
                    <button key={t} onClick={() => setSelected(p => ({ ...p, time: t }))} className={cn('px-3.5 py-2 rounded-xl text-xs font-medium border transition-all', selected.time === t ? 'bg-primary text-white border-primary' : 'bg-secondary border-border hover:border-primary/40')}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-2.5 font-medium">几个人？</p>
                <div className="flex gap-2">
                  {[2, 3, 4].map(n => (
                    <button key={n} onClick={() => setSelected(p => ({ ...p, spots: n }))} className={cn('w-12 h-10 rounded-xl text-sm font-bold border transition-all', selected.spots === n ? 'bg-primary text-white border-primary' : 'bg-secondary border-border hover:border-primary/40')}>
                      {n}人
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-2.5 font-medium">说点啥（选填）</p>
                <input value={selected.note} onChange={e => setSelected(p => ({ ...p, note: e.target.value }))} placeholder="比如：不能吃辣 / AA / 想聊天…" className="w-full bg-secondary border border-border rounded-xl px-4 py-2.5 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30" />
              </div>
              <button onClick={onClose} disabled={!selected.restaurant || !selected.time} className={cn('w-full py-3 rounded-2xl text-sm font-bold transition-all', selected.restaurant && selected.time ? 'bg-primary text-white hover:opacity-90 active:scale-[0.98]' : 'bg-muted text-muted-foreground cursor-not-allowed')}>
                发布拼饭
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export function BuddyPage() {
  const navigate = useNavigate()
  const profile = getProfile()
  const [filter, setFilter] = useState<TimeSlot | 'all'>('all')
  const [joinedIds, setJoinedIds] = useState<Set<string>>(new Set())
  const [showCreate, setShowCreate] = useState(false)

  const filtered = filter === 'all' ? mockBuddies : mockBuddies.filter(b => b.timeSlot === filter)

  const handleJoin = (id: string) => {
    setJoinedIds(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id); else next.add(id)
      return next
    })
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-16 z-30 bg-background/90 backdrop-blur-md border-b border-border">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 flex items-center justify-between">
          <div className="flex">
            {timeFilters.map(f => (
              <button
                key={f.value}
                onClick={() => setFilter(f.value)}
                className={cn(
                  'flex items-center gap-1.5 px-4 py-3.5 text-sm font-medium border-b-2 transition-colors',
                  filter === f.value ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground'
                )}
              >
                <f.icon className="w-3.5 h-3.5" />
                {f.label}
              </button>
            ))}
          </div>
          <button
            onClick={() => setShowCreate(true)}
            className="flex items-center gap-1.5 text-xs text-white font-semibold bg-primary hover:opacity-90 px-3.5 py-1.5 rounded-full transition-all active:scale-95 shadow-sm shadow-primary/25"
          >
            <Plus className="w-3.5 h-3.5" />发起拼饭
          </button>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-5 sm:px-8 py-6">
        {/* AI tip */}
        <div className="flex items-start gap-2.5 bg-accent/60 border border-primary/10 rounded-2xl px-4 py-3 mb-6">
          <Sparkles className="w-4 h-4 text-primary shrink-0 mt-0.5" />
          <div>
            <p className="text-xs text-foreground font-medium leading-relaxed">
              {profile.name
                ? `${profile.name}，现在有 ${filtered.length} 个拼饭在等人加入`
                : `附近有 ${filtered.length} 个拼饭在等人加入`}
            </p>
            <p className="text-[11px] text-muted-foreground mt-0.5">点「我来」一键加入，吃完自动解散，不留社交负担</p>
          </div>
        </div>

        {/* Cards */}
        <div className="space-y-3">
          {filtered.map(card => {
            const joined = joinedIds.has(card.id)
            const spotsLeft = card.spotsTotal - card.spotsTaken - (joined ? 1 : 0)
            const full = spotsLeft <= 0

            return (
              <div key={card.id} className={cn('bg-card rounded-2xl border overflow-hidden transition-all', joined ? 'border-primary/40 shadow-sm shadow-primary/10' : 'border-border hover:border-primary/20')}>
                <div className="p-4">
                  {/* Top row: user + time */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2.5">
                      <div className={cn('w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold text-white shrink-0', card.avatarBg)}>
                        {card.avatar}
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-sm font-semibold">{card.user}</span>
                          <span className="text-[10px] text-muted-foreground bg-secondary px-1.5 py-0.5 rounded-full">{card.school}</span>
                        </div>
                        <span className="text-[11px] text-muted-foreground">{card.postedAgo}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1 text-sm font-semibold text-foreground">
                        <Clock className="w-3.5 h-3.5 text-primary" />
                        {card.time}
                      </div>
                    </div>
                  </div>

                  {/* Restaurant + navigate */}
                  <button
                    onClick={() => navigate(`/restaurant/${card.restaurantId}`)}
                    className="flex items-center gap-2 mb-3 group"
                  >
                    <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
                    <span className="text-sm font-semibold text-primary group-hover:underline">{card.restaurant}</span>
                    <ChevronRight className="w-3.5 h-3.5 text-primary/50" />
                  </button>

                  {/* Note */}
                  {card.note && (
                    <p className="text-xs text-muted-foreground leading-relaxed mb-3 bg-secondary/60 rounded-xl px-3 py-2 italic">
                      "{card.note}"
                    </p>
                  )}

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {card.tags.map(t => (
                      <span key={t} className="text-[11px] bg-secondary text-secondary-foreground px-2.5 py-1 rounded-full">{t}</span>
                    ))}
                  </div>

                  {/* Bottom: avatars + spots + join button */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="flex -space-x-1.5">
                        {card.joinedAvatars.map((a, i) => (
                          <div key={i} className={cn('w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold text-white ring-2 ring-card', a.bg)}>
                            {a.char}
                          </div>
                        ))}
                        {joined && (
                          <div className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold text-white ring-2 ring-card bg-primary">
                            {(profile.name || '我').charAt(0)}
                          </div>
                        )}
                      </div>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Users className="w-3 h-3" />
                        <span>
                          {full ? (
                            <span className="text-primary font-semibold">已满</span>
                          ) : (
                            <>还差 <span className="text-foreground font-semibold">{spotsLeft}</span> 人</>
                          )}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => handleJoin(card.id)}
                      disabled={full && !joined}
                      className={cn(
                        'flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all',
                        joined
                          ? 'bg-primary/10 text-primary border border-primary/30'
                          : full
                            ? 'bg-muted text-muted-foreground cursor-not-allowed'
                            : 'bg-primary text-white hover:opacity-90 active:scale-95 shadow-sm shadow-primary/20'
                      )}
                    >
                      {joined ? <><Check className="w-3 h-3" />已加入</> : full ? '已满' : '我来'}
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <Utensils className="w-10 h-10 text-muted-foreground/30 mb-3" />
            <p className="text-sm font-medium text-muted-foreground mb-1">这个时段还没有拼饭</p>
            <p className="text-xs text-muted-foreground mb-4">做第一个发起的人吧</p>
            <button onClick={() => setShowCreate(true)} className="text-xs text-primary font-semibold bg-primary/10 hover:bg-primary/20 px-4 py-2 rounded-full transition-colors">
              发起拼饭
            </button>
          </div>
        )}
      </div>

      {showCreate && <CreateSheet onClose={() => setShowCreate(false)} />}
    </div>
  )
}
