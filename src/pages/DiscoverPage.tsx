import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import {
  TrendingUp, MapPin, Star, ChevronRight, ChevronUp,
  Flame, Users, Camera, Clock, Trophy, ThumbsUp,
  Zap, MessageCircle
} from 'lucide-react'
import { cn } from '@/lib/utils'

const tabs = ['食评接力', '热榜', '附近', '活动']

/* ─── 食评接力 data ─── */
const weeklyTopic = {
  title: '大学城最被低估的店是？',
  subtitle: '本周话题 · 还剩 3 天',
  totalVotes: 186,
  icon: Trophy,
}

const topicPicks = [
  { rank: 1, shop: '云吞面世家', shopId: 'r15', user: '大壮', avatar: '壮', avatarBg: 'bg-sky-500', comment: '汤底绝了，但很少人来', votes: 47, voted: false },
  { rank: 2, shop: '木桶饭·快餐', shopId: 'r13', user: '阿雪', avatar: '雪', avatarBg: 'bg-rose-400', comment: '12块三菜一汤，性价比无敌', votes: 38, voted: false },
  { rank: 3, shop: '螺满地螺蛳粉', shopId: 'r14', user: '晓萌', avatar: '萌', avatarBg: 'bg-violet-400', comment: '臭到过瘾，回头率超高', votes: 31, voted: true },
  { rank: 4, shop: '铁板烧·街角', shopId: 'r20', user: '小李', avatar: '李', avatarBg: 'bg-blue-400', comment: '深夜路边铁板烧氛围感满分', votes: 24, voted: false },
  { rank: 5, shop: '老广肠粉店', shopId: 'r08', user: '阿杰', avatar: '杰', avatarBg: 'bg-emerald-500', comment: '早上排队都值，本地味儿', votes: 19, voted: false },
]

const pastTopics = [
  { title: '考试周必去的 comfort food', winner: '湘里人家', votes: 234 },
  { title: '10块钱能吃到的最好的是？', winner: '沙县小吃', votes: 198 },
  { title: '最适合第一次约饭的店', winner: '椰子鸡·海南味', votes: 156 },
]

/* ─── 热榜 data ─── */
const trending = [
  { rank: 1, name: '日日顺煲仔饭', id: 'r05', heat: '2.1k 热度', change: '+12%', img: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=120&q=80', hot: true },
  { rank: 2, name: '湘里人家', id: 'r01', heat: '1.8k 热度', change: '+5%', img: 'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=120&q=80', hot: true },
  { rank: 3, name: '素心坊', id: 'r19', heat: '1.2k 热度', change: '+23%', img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=120&q=80', hot: false },
  { rank: 4, name: '黄焖鸡米饭', id: 'r07', heat: '980 热度', change: '-3%', img: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=120&q=80', hot: false },
  { rank: 5, name: '兰州正宗牛肉面', id: 'r03', heat: '870 热度', change: '+8%', img: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=120&q=80', hot: false },
]

/* ─── 附近 data ─── */
const nearbyShops = [
  { name: '湘里人家', id: 'r01', category: '湘菜', distance: '300m', rating: 4.5, reviews: 128, img: 'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=400&q=80', open: true },
  { name: '日日顺煲仔饭', id: 'r05', category: '粤菜', distance: '150m', rating: 5, reviews: 96, img: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&q=80', open: true },
  { name: '黄焖鸡米饭', id: 'r07', category: '快餐', distance: '80m', rating: 4, reviews: 203, img: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=400&q=80', open: true },
  { name: '兰州正宗牛肉面', id: 'r03', category: '面食', distance: '280m', rating: 4, reviews: 77, img: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&q=80', open: false },
]

/* ─── 活动 data ─── */
const activities = [
  {
    title: '打卡挑战：探索新店 7 天',
    desc: '连续 7 天去不同餐厅打卡，完成即得 200 积分 + 限定勋章',
    deadline: '3/25 截止', joined: 142,
    img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80',
    color: 'from-amber-500/80 to-orange-500/80', joined_me: false,
  },
  {
    title: '晒出你的本周最爱',
    desc: '发布一条带图食评，被选为周精选可获得 50 元餐饮优惠券',
    deadline: '每周日评选', joined: 89,
    img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80',
    color: 'from-rose-500/80 to-pink-500/80', joined_me: true,
  },
]

export function DiscoverPage() {
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  const tabFromUrl = searchParams.get('tab')
  const [activeTab, setActiveTab] = useState(tabFromUrl && tabs.includes(tabFromUrl) ? tabFromUrl : '食评接力')

  useEffect(() => {
    if (tabFromUrl && tabs.includes(tabFromUrl) && tabFromUrl !== activeTab) {
      setActiveTab(tabFromUrl)
    }
  }, [tabFromUrl])

  const handleTabChange = (tab: string) => {
    setActiveTab(tab)
    setSearchParams(tab === '食评接力' ? {} : { tab })
  }

  const [pickVotes, setPickVotes] = useState(topicPicks.map(p => ({ votes: p.votes, voted: p.voted })))
  const [joinedActivities, setJoinedActivities] = useState(activities.map(a => a.joined_me))

  const toggleVote = (i: number) => {
    setPickVotes(prev => prev.map((p, idx) =>
      idx === i ? { ...p, voted: !p.voted, votes: p.voted ? p.votes - 1 : p.votes + 1 } : p
    ))
  }

  const totalVotes = pickVotes.reduce((s, p) => s + p.votes, 0)
  const maxVotes = Math.max(...pickVotes.map(p => p.votes))

  return (
    <div className="min-h-screen bg-background">
      <div className="sticky top-16 z-30 bg-background/90 backdrop-blur-md border-b border-border">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 flex items-center justify-between">
          <div className="flex">
            {tabs.map(tab => (
              <button
                key={tab}
                onClick={() => handleTabChange(tab)}
                className={cn(
                  'px-4 py-3.5 text-sm font-medium border-b-2 transition-colors',
                  activeTab === tab ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground'
                )}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-5 sm:px-8 py-6">

        {/* 食评接力 */}
        {activeTab === '食评接力' && (
          <div className="max-w-2xl mx-auto">
            {/* Topic hero */}
            <div className="bg-gradient-to-br from-primary/10 via-accent to-primary/5 rounded-3xl p-6 mb-8 border border-primary/15">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-2xl bg-primary flex items-center justify-center">
                    <weeklyTopic.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-[11px] text-primary font-semibold tracking-wide">{weeklyTopic.subtitle}</p>
                    <h2 className="text-lg font-bold text-foreground leading-tight mt-0.5">{weeklyTopic.title}</h2>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-2xl font-black text-primary">{totalVotes}</p>
                  <p className="text-[10px] text-muted-foreground">总投票</p>
                </div>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">选一家你觉得被低估的店，说一句话。高赞者获 <span className="text-primary font-semibold">50 积分 + 本周之星</span> 勋章</p>
            </div>

            {/* Picks */}
            <div className="space-y-3 mb-8">
              {topicPicks.map((pick, i) => {
                const pv = pickVotes[i]
                const barWidth = maxVotes > 0 ? (pv.votes / maxVotes) * 100 : 0
                return (
                  <div key={pick.shopId} className={cn('relative bg-card rounded-2xl border overflow-hidden transition-all', pv.voted ? 'border-primary/30' : 'border-border')}>
                    {/* Vote bar background */}
                    <div className="absolute inset-0 pointer-events-none">
                      <div
                        className={cn('h-full transition-all duration-500 rounded-r-2xl', pv.voted ? 'bg-primary/8' : 'bg-secondary/50')}
                        style={{ width: `${barWidth}%` }}
                      />
                    </div>

                    <div className="relative flex items-center gap-3.5 px-4 py-3.5">
                      {/* Rank */}
                      <span className={cn(
                        'text-lg font-black w-6 text-center shrink-0',
                        pick.rank === 1 ? 'text-amber-500' : pick.rank === 2 ? 'text-zinc-400' : pick.rank === 3 ? 'text-amber-700' : 'text-muted-foreground/50'
                      )}>
                        {pick.rank}
                      </span>

                      {/* Avatar */}
                      <div className={cn('w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0', pick.avatarBg)}>
                        {pick.avatar}
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5 mb-0.5">
                          <button onClick={() => navigate(`/restaurant/${pick.shopId}`)} className="text-sm font-semibold text-foreground hover:text-primary transition-colors truncate">
                            {pick.shop}
                          </button>
                          {pick.rank <= 2 && <Flame className="w-3 h-3 text-amber-500 shrink-0" />}
                        </div>
                        <p className="text-xs text-muted-foreground truncate">"{pick.comment}"</p>
                      </div>

                      {/* Vote button */}
                      <button
                        onClick={() => toggleVote(i)}
                        className={cn(
                          'flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-all shrink-0',
                          pv.voted
                            ? 'bg-primary text-white'
                            : 'bg-secondary text-muted-foreground hover:text-primary hover:bg-primary/10'
                        )}
                      >
                        <ChevronUp className="w-3.5 h-3.5" />
                        <span className="text-xs font-bold">{pv.votes}</span>
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Add my pick CTA */}
            <div className="bg-card rounded-2xl border border-dashed border-primary/30 p-5 flex items-center justify-between mb-10">
              <div>
                <p className="text-sm font-semibold text-foreground mb-0.5">你心中被低估的店呢？</p>
                <p className="text-xs text-muted-foreground">选一家 + 写一句话，就能参与</p>
              </div>
              <button className="flex items-center gap-1.5 bg-primary text-white text-xs font-bold px-4 py-2 rounded-xl hover:opacity-90 active:scale-95 transition-all shadow-sm shadow-primary/20">
                <Zap className="w-3.5 h-3.5" />我也选
              </button>
            </div>

            {/* Past topics */}
            <div>
              <h3 className="text-xs text-muted-foreground font-semibold mb-3 tracking-wide">往期话题</h3>
              <div className="space-y-2">
                {pastTopics.map((t, i) => (
                  <div key={i} className="flex items-center gap-3 bg-card rounded-xl border border-border px-4 py-3 hover:bg-secondary/40 transition-colors cursor-pointer">
                    <MessageCircle className="w-4 h-4 text-muted-foreground shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">{t.title}</p>
                      <p className="text-[11px] text-muted-foreground mt-0.5">冠军：{t.winner} · {t.votes} 票</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 热榜 */}
        {activeTab === '热榜' && (
          <div className="max-w-2xl mx-auto space-y-3">
            <div className="flex items-center gap-2 mb-6">
              <TrendingUp className="w-5 h-5 text-primary" />
              <h2 className="text-base font-bold">本周热门餐厅</h2>
              <span className="text-xs text-muted-foreground">· 每天更新</span>
            </div>
            {trending.map(item => (
              <div
                key={item.rank}
                onClick={() => navigate(`/restaurant/${item.id}`)}
                className="flex items-center gap-4 bg-card rounded-2xl border border-border px-4 py-3 hover:border-primary/30 transition-colors cursor-pointer"
              >
                <span className={cn(
                  'text-lg font-black w-6 text-center shrink-0',
                  item.rank === 1 ? 'text-amber-500' : item.rank === 2 ? 'text-zinc-400' : item.rank === 3 ? 'text-amber-700' : 'text-muted-foreground'
                )}>
                  {item.rank}
                </span>
                <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0">
                  <img src={item.img} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-foreground">{item.name}</span>
                    {item.hot && (
                      <span className="flex items-center gap-0.5 text-[10px] bg-red-50 text-red-500 px-1.5 py-0.5 rounded-full font-bold">
                        <Flame className="w-2.5 h-2.5" />热
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">{item.heat}</p>
                </div>
                <span className={cn('text-xs font-semibold shrink-0', item.change.startsWith('+') ? 'text-green-600' : 'text-red-400')}>
                  {item.change}
                </span>
                <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0" />
              </div>
            ))}
          </div>
        )}

        {/* 附近 */}
        {activeTab === '附近' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {nearbyShops.map(shop => (
              <div
                key={shop.name}
                onClick={() => navigate(`/restaurant/${shop.id}`)}
                className="bg-card rounded-2xl border border-border overflow-hidden hover:shadow-md transition-shadow cursor-pointer group"
              >
                <div className="relative h-36 overflow-hidden">
                  <img src={shop.img} alt={shop.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute top-2 right-2">
                    <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full', shop.open ? 'bg-green-500 text-white' : 'bg-muted text-muted-foreground')}>
                      {shop.open ? '营业中' : '休息'}
                    </span>
                  </div>
                  <div className="absolute bottom-2 left-2 right-2">
                    <p className="text-sm font-bold text-white">{shop.name}</p>
                    <p className="text-[11px] text-white/75">{shop.category}</p>
                  </div>
                </div>
                <div className="px-3 py-2.5 flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 fill-primary stroke-none" />
                    <span className="text-xs font-semibold text-primary">{shop.rating}</span>
                    <span className="text-[10px] text-muted-foreground ml-1">{shop.reviews}条评价</span>
                  </div>
                  <div className="flex items-center gap-0.5 text-[11px] text-muted-foreground">
                    <MapPin className="w-3 h-3" />{shop.distance}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 活动 */}
        {activeTab === '活动' && (
          <div className="max-w-2xl mx-auto space-y-4">
            {activities.map((act, i) => (
              <div key={i} className="rounded-2xl overflow-hidden border border-border">
                <div className="relative h-40 overflow-hidden">
                  <img src={act.img} alt={act.title} className="w-full h-full object-cover" />
                  <div className={cn('absolute inset-0 bg-gradient-to-r', act.color)} />
                  <div className="absolute inset-0 p-5 flex flex-col justify-between">
                    <div className="flex items-center gap-2">
                      <span className="bg-white/20 backdrop-blur-sm text-white text-[11px] font-semibold px-2.5 py-1 rounded-full border border-white/30">限时活动</span>
                      <span className="text-white/80 text-[11px]">{act.deadline}</span>
                    </div>
                    <h3 className="text-lg font-bold text-white">{act.title}</h3>
                  </div>
                </div>
                <div className="bg-card px-5 py-4">
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">{act.desc}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Users className="w-3.5 h-3.5" />
                      <span>{act.joined} 人参与</span>
                    </div>
                    <button
                      onClick={() => setJoinedActivities(prev => prev.map((v, idx) => idx === i ? !v : v))}
                      className={cn(
                        'text-sm font-semibold px-5 py-2 rounded-xl transition-all',
                        joinedActivities[i] ? 'bg-secondary text-muted-foreground' : 'bg-primary text-white hover:opacity-90 active:scale-95'
                      )}
                    >
                      {joinedActivities[i] ? '已参与' : '立即参与'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
            <div className="rounded-2xl border border-dashed border-border py-12 flex flex-col items-center gap-2 text-muted-foreground">
              <Camera className="w-8 h-8 opacity-40" />
              <p className="text-sm font-medium">更多活动即将上线</p>
              <p className="text-xs">关注后第一时间通知你</p>
              <button className="mt-2 text-xs text-primary font-semibold bg-primary/10 hover:bg-primary/20 px-4 py-1.5 rounded-full transition-colors">
                开启通知
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
