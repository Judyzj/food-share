import { useParams, useNavigate } from 'react-router-dom'
import {
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer,
} from 'recharts'
import { ArrowLeft, Navigation, MapPin, Star, Clock } from 'lucide-react'
import { restaurants, universities } from '@/data/restaurants'
import { getProfile } from '@/lib/profileStore'
import { cn } from '@/lib/utils'

export function RestaurantPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const restaurant = restaurants.find(r => r.id === id)
  const profile = getProfile()

  if (!restaurant) {
    return (
      <div className="flex items-center justify-center min-h-[60vh] text-sm text-muted-foreground">
        <div className="text-center">
          <p className="text-3xl mb-2">🤷</p>
          <p>餐厅不存在</p>
          <button onClick={() => navigate('/')} className="mt-3 text-primary text-xs underline">返回</button>
        </div>
      </div>
    )
  }

  const radar = [
    { d: '口味', v: restaurant.ratings.taste },
    { d: '分量', v: restaurant.ratings.portion },
    { d: '性价比', v: restaurant.ratings.value },
    { d: '速度', v: restaurant.ratings.speed },
    { d: '环境', v: restaurant.ratings.environment },
  ]

  const avg = ((restaurant.ratings.taste + restaurant.ratings.portion + restaurant.ratings.value + restaurant.ratings.speed + restaurant.ratings.environment) / 5).toFixed(1)

  return (
    <div className="max-w-3xl mx-auto pb-8">
      {/* Hero */}
      <div className="relative h-56 md:h-72 lg:h-80">
        <img src={restaurant.image} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <button
          onClick={() => navigate(-1)}
          className="absolute top-4 left-4 w-9 h-9 bg-card/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-card transition"
        >
          <ArrowLeft className="w-4 h-4 text-foreground" />
        </button>
        <div className="absolute bottom-4 left-5 right-5 text-white">
          <p className="text-[11px] text-white/70 mb-1">{restaurant.cuisine}</p>
          <h1 className="text-[22px] lg:text-[28px] font-bold">{restaurant.name}</h1>
        </div>
      </div>

      <div className="px-5 lg:px-6 pt-5 space-y-5">
        {/* Key metrics */}
        <div className="flex items-center gap-4 text-sm text-muted-foreground flex-wrap">
          <span className="flex items-center gap-1 font-semibold text-primary text-base">
            <Star className="w-4 h-4 fill-primary stroke-none" />{avg}
          </span>
          <span>¥{restaurant.avgPrice}/人</span>
          <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{restaurant.hours}</span>
          <span>{restaurant.reviewCount} 评价</span>
        </div>

        {/* Address + distances */}
        <div>
          <p className="text-sm text-foreground mb-2">{restaurant.address}</p>
          <div className="flex gap-1.5 flex-wrap">
            {universities.map(u => (
              <span
                key={u.id}
                className={cn(
                  'text-[11px] px-2.5 py-0.5 rounded-full',
                  u.id === (profile.school || 'sysu')
                    ? 'bg-accent text-accent-foreground font-medium'
                    : 'bg-secondary text-muted-foreground'
                )}
              >
                <MapPin className="w-2.5 h-2.5 inline mr-0.5" />
                {u.short} {restaurant.distance[u.id]}
              </span>
            ))}
          </div>
        </div>

        {/* Tags */}
        <div className="flex gap-1.5 flex-wrap">
          {restaurant.tags.slice(0, 5).map(t => (
            <span key={t} className="text-[11px] px-2.5 py-1 bg-secondary text-secondary-foreground rounded-full">{t}</span>
          ))}
        </div>

        {/* Radar + Dishes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-card border border-border rounded-2xl p-4 lg:p-5">
            <h3 className="text-sm font-semibold text-foreground mb-1">学生评分</h3>
            <p className="text-[11px] text-muted-foreground mb-2">{restaurant.reviewCount} 位同学的真实反馈</p>
            <ResponsiveContainer width="100%" height={220}>
              <RadarChart data={radar}>
                <PolarGrid stroke="oklch(0.9 0.01 60)" />
                <PolarAngleAxis dataKey="d" tick={{ fontSize: 11, fill: 'oklch(0.55 0.01 40)' }} />
                <PolarRadiusAxis domain={[0, 5]} tick={false} axisLine={false} />
                <Radar dataKey="v" stroke="oklch(0.65 0.2 40)" fill="oklch(0.65 0.2 40)" fillOpacity={0.12} strokeWidth={1.5} />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-card border border-border rounded-2xl p-4 lg:p-5">
            <h3 className="text-sm font-semibold text-foreground mb-4">推荐菜</h3>
            <div className="space-y-4">
              {restaurant.dishes.map(d => (
                <div key={d.name} className="flex items-center gap-3">
                  <img src={d.image} alt="" className="w-14 h-14 rounded-xl object-cover flex-shrink-0" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-foreground truncate">{d.name}</p>
                      {d.popular && (
                        <span className="text-[10px] bg-accent text-accent-foreground px-1.5 py-0.5 rounded-full flex-shrink-0">人气</span>
                      )}
                    </div>
                    <p className="text-xs text-primary font-medium mt-0.5">¥{d.price}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Navigate button */}
        <button
          onClick={() => window.open(`https://uri.amap.com/search?keyword=${encodeURIComponent(restaurant.name)}&city=广州`, '_blank')}
          className="w-full bg-primary text-primary-foreground text-sm font-medium py-3.5 rounded-2xl flex items-center justify-center gap-2 hover:opacity-90 transition"
        >
          <Navigation className="w-4 h-4" />
          导航到这里
        </button>
      </div>
    </div>
  )
}
