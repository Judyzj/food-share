import { useNavigate } from 'react-router-dom'
import { MapPin, Sparkles } from 'lucide-react'
import type { Restaurant } from '@/data/types'

interface Props {
  restaurant: Restaurant
  school?: string
  matchScore?: number
  matchReason?: string
  compact?: boolean
}

export function RestaurantCard({ restaurant, school = 'sysu', matchScore, matchReason, compact }: Props) {
  const navigate = useNavigate()
  const avg = (
    (restaurant.ratings.taste + restaurant.ratings.portion + restaurant.ratings.value +
      restaurant.ratings.speed + restaurant.ratings.environment) / 5
  ).toFixed(1)

  if (compact) {
    return (
      <div
        onClick={() => navigate(`/restaurant/${restaurant.id}`)}
        className="flex gap-3 p-3 bg-card rounded-2xl border border-border cursor-pointer hover:border-primary/30 hover:shadow-sm transition-all"
      >
        <img src={restaurant.image} alt="" className="w-16 h-16 rounded-xl object-cover flex-shrink-0" />
        <div className="flex-1 min-w-0">
          <div className="flex items-baseline justify-between">
            <h4 className="text-sm font-semibold text-foreground truncate">{restaurant.name}</h4>
            {matchScore && (
              <span className="text-[11px] font-bold text-primary ml-2 flex-shrink-0">{matchScore}%</span>
            )}
          </div>
          <p className="text-[11px] text-muted-foreground mt-0.5">
            ¥{restaurant.avgPrice} · {restaurant.distance[school]}
          </p>
          {matchReason && (
            <div className="flex items-start gap-1 mt-1">
              <Sparkles className="w-3 h-3 text-primary mt-0.5 shrink-0" />
              <p className="text-[11px] text-primary/80 leading-snug line-clamp-2">{matchReason}</p>
            </div>
          )}
        </div>
      </div>
    )
  }

  return (
    <div
      onClick={() => navigate(`/restaurant/${restaurant.id}`)}
      className="group bg-card rounded-2xl overflow-hidden cursor-pointer border border-border hover:border-primary/30 hover:shadow-md transition-all"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={restaurant.image}
          alt=""
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      <div className="px-3.5 py-3">
        <div className="flex items-baseline justify-between">
          <h3 className="text-sm font-semibold text-foreground truncate">{restaurant.name}</h3>
          <span className="text-xs font-semibold text-primary ml-2 flex-shrink-0">{avg}</span>
        </div>

        <div className="flex items-center gap-1.5 mt-1">
          <span className="text-[11px] text-muted-foreground">{restaurant.cuisine}</span>
          <span className="text-muted-foreground text-[11px]">·</span>
          <span className="text-[11px] text-muted-foreground">¥{restaurant.avgPrice}</span>
          <span className="text-muted-foreground text-[11px]">·</span>
          <span className="text-[11px] text-muted-foreground flex items-center gap-0.5">
            <MapPin className="w-2.5 h-2.5" />{restaurant.distance[school]}
          </span>
        </div>
      </div>
    </div>
  )
}
