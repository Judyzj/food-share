import { useState } from 'react'
import {
  Heart, MessageCircle, Share2, Bookmark,
  TrendingUp, MapPin, Star, ChevronRight,
  Flame, Users, PenLine, Camera, Clock
} from 'lucide-react'
import { cn } from '@/lib/utils'

const tabs = ['广场', '热榜', '附近', '活动']

const posts = [
  {
    user: '小李', avatar: '李', avatarBg: 'bg-blue-400', time: '10分钟前',
    shop: '湘里人家',
    text: '今天辣椒炒肉超级下饭！！！吃完整个人都冒汗了，辣味刚好，强烈推荐下午饭点这个',
    img: 'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=600&q=80',
    likes: 14, comments: 5, liked: false, saved: false, tags: ['湘菜', '辣的美食'],
  },
  {
    user: '阿雪', avatar: '雪', avatarBg: 'bg-rose-400', time: '1小时前',
    shop: '绿野轻食',
    text: '终于找到一家不贵又新鲜的轻食了！沙拉配的芝麻汁一绝，而且分量很足，30块钱吃饱完全没问题',
    img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80',
    likes: 8, comments: 3, liked: false, saved: true, tags: ['轻食', '性价比'],
  },
  {
    user: '大壮', avatar: '壮', avatarBg: 'bg-green-500', time: '2小时前',
    shop: '兰州正宗牛肉面',
    text: '面是真大碗！汤汁醇厚，加辣版更香，5块钱加辣超值。唯一缺点是排队要20分钟，建议错峰',
    img: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&q=80',
    likes: 21, comments: 9, liked: true, saved: false, tags: ['面食', '排队也值'],
  },
  {
    user: '晓萌', avatar: '萌', avatarBg: 'bg-violet-400', time: '3小时前',
    shop: '日日顺煲仔饭',
    text: '煲仔饭锅巴是真的绝！等了将近20分钟，但每一口都是值得的。腊肠蛋黄款是首选，不要点别的',
    img: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600&q=80',
    likes: 36, comments: 14, liked: false, saved: false, tags: ['粤菜', '必吃'],
  },
]

const trending = [
  { rank: 1, name: '日日顺煲仔饭', heat: '2.1k 热度', change: '+12%', img: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=120&q=80', hot: true },
  { rank: 2, name: '湘里人家', heat: '1.8k 热度', change: '+5%', img: 'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=120&q=80', hot: true },
  { rank: 3, name: '绿野轻食', heat: '1.2k 热度', change: '+23%', img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=120&q=80', hot: false },
  { rank: 4, name: '黄焖鸡米饭', heat: '980 热度', change: '-3%', img: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=120&q=80', hot: false },
  { rank: 5, name: '兰州正宗牛肉面', heat: '870 热度', change: '+8%', img: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=120&q=80', hot: false },
]

const nearbyShops = [
  { name: '湘里人家', category: '湘菜', distance: '300m', rating: 4.5, reviews: 128, img: 'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=400&q=80', open: true },
  { name: '日日顺煲仔饭', category: '粤菜', distance: '150m', rating: 5, reviews: 96, img: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&q=80', open: true },
  { name: '黄焖鸡米饭', category: '快餐', distance: '80m', rating: 4, reviews: 203, img: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=400&q=80', open: true },
  { name: '兰州正宗牛肉面', category: '面食', distance: '280m', rating: 4, reviews: 77, img: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&q=80', open: false },
]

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

function PostCard({
  post, onLike, onSave
}: {
  post: typeof posts[0] & { likes: number }
  onLike: () => void
  onSave: () => void
}) {
  return (
    <article className="bg-card rounded-2xl border border-border overflow-hidden">
      <div className="flex items-center gap-3 px-4 pt-4 pb-3">
        <div className={cn('w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold text-white shrink-0', post.avatarBg)}>
          {post.avatar}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="text-sm font-semibold text-foreground">{post.user}</span>
            <span className="text-xs text-muted-foreground">· {post.shop}</span>
          </div>
          <div className="flex items-center gap-1 mt-0.5">
            <Clock className="w-3 h-3 text-muted-foreground" />
            <span className="text-[11px] text-muted-foreground">{post.time}</span>
          </div>
        </div>
        <MapPin className="w-4 h-4 text-muted-foreground" />
      </div>
      <p className="px-4 pb-3 text-sm text-foreground leading-relaxed">{post.text}</p>
      <div className="relative h-52 overflow-hidden">
        <img src={post.img} alt={post.shop} className="w-full h-full object-cover" />
        <div className="absolute bottom-2 left-2 flex gap-1.5 flex-wrap">
          {post.tags.map(t => (
            <span key={t} className="text-[10px] bg-black/50 text-white px-2 py-0.5 rounded-full backdrop-blur-sm">#{t}</span>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-1 px-3 py-2.5">
        <button
          onClick={onLike}
          className={cn('flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all', post.liked ? 'text-rose-500 bg-rose-50' : 'text-muted-foreground hover:bg-secondary')}
        >
          <Heart className={cn('w-4 h-4', post.liked && 'fill-rose-500 stroke-none')} />
          {post.likes}
        </button>
        <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium text-muted-foreground hover:bg-secondary transition-colors">
          <MessageCircle className="w-4 h-4" />
          {post.comments}
        </button>
        <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium text-muted-foreground hover:bg-secondary transition-colors">
          <Share2 className="w-4 h-4" />
        </button>
        <button
          onClick={onSave}
          className={cn('ml-auto flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all', post.saved ? 'text-primary bg-accent' : 'text-muted-foreground hover:bg-secondary')}
        >
          <Bookmark className={cn('w-4 h-4', post.saved && 'fill-primary stroke-none')} />
        </button>
      </div>
    </article>
  )
}

export function DiscoverPage() {
  const [activeTab, setActiveTab] = useState('广场')
  const [postStates, setPostStates] = useState(
    posts.map(p => ({ liked: p.liked, saved: p.saved, likes: p.likes }))
  )
  const [joinedActivities, setJoinedActivities] = useState(activities.map(a => a.joined_me))

  function toggleLike(i: number) {
    setPostStates(prev => prev.map((p, idx) =>
      idx === i ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 } : p
    ))
  }
  function toggleSave(i: number) {
    setPostStates(prev => prev.map((p, idx) => idx === i ? { ...p, saved: !p.saved } : p))
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="sticky top-16 z-30 bg-background/90 backdrop-blur-md border-b border-border">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 flex items-center justify-between">
          <div className="flex">
            {tabs.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  'px-4 py-3.5 text-sm font-medium border-b-2 transition-colors',
                  activeTab === tab ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground'
                )}
              >
                {tab}
              </button>
            ))}
          </div>
          {activeTab === '广场' && (
            <button className="flex items-center gap-1.5 text-xs text-primary font-semibold bg-primary/10 hover:bg-primary/20 px-3 py-1.5 rounded-full transition-colors">
              <PenLine className="w-3.5 h-3.5" />发动态
            </button>
          )}
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-5 sm:px-8 py-6">

        {activeTab === '广场' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {posts.map((post, i) => (
              <PostCard
                key={i}
                post={{ ...post, liked: postStates[i].liked, saved: postStates[i].saved, likes: postStates[i].likes }}
                onLike={() => toggleLike(i)}
                onSave={() => toggleSave(i)}
              />
            ))}
          </div>
        )}

        {activeTab === '热榜' && (
          <div className="max-w-2xl mx-auto space-y-3">
            <div className="flex items-center gap-2 mb-6">
              <TrendingUp className="w-5 h-5 text-primary" />
              <h2 className="text-base font-bold">本周热门餐厅</h2>
              <span className="text-xs text-muted-foreground">· 每天更新</span>
            </div>
            {trending.map(item => (
              <div key={item.rank} className="flex items-center gap-4 bg-card rounded-2xl border border-border px-4 py-3 hover:border-primary/30 transition-colors cursor-pointer">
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

        {activeTab === '附近' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {nearbyShops.map(shop => (
              <div key={shop.name} className="bg-card rounded-2xl border border-border overflow-hidden hover:shadow-md transition-shadow cursor-pointer group">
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
