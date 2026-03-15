export interface Restaurant {
  id: string
  name: string
  cuisine: string
  tags: string[]
  priceRange: string
  avgPrice: number
  distance: Record<string, string>
  hours: string
  address: string
  image: string
  dishes: Dish[]
  ratings: StudentRatings
  reviewCount: number
  scene: string[]
}

export interface Dish {
  name: string
  price: number
  image: string
  popular: boolean
}

export interface StudentRatings {
  taste: number
  portion: number
  value: number
  speed: number
  environment: number
}

export interface UserProfile {
  id: string
  name: string
  school: string
  spiceLevel: string
  budget: string
  avgBudget: number
  allergies: string[]
  preferredCuisines: string[]
  dislikedCuisines: string[]
  mealTiming: string
  eatingSpeed: string
  scenes: string[]
  recentMoods: string[]
  visitHistory: VisitRecord[]
  personalityTraits: string[]
  updatedAt: string
  conversationCount: number
}

export interface VisitRecord {
  restaurantId: string
  restaurantName: string
  date: string
  rating: number
  comment: string
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: number
  recommendations?: RecommendationCard[]
}

export interface RecommendationCard {
  restaurantId: string
  reason: string
  matchScore: number
}
