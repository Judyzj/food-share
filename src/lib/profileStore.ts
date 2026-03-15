import type { UserProfile, ChatMessage } from '@/data/types'
import { emptyProfile, demoProfile } from '@/data/demoProfiles'

const PROFILE_KEY = 'foodmap_profile'
const CHAT_KEY = 'foodmap_chat'
const ACTIVE_USER_KEY = 'foodmap_active_user'

export function getActiveUser(): 'new' | 'demo' {
  return (localStorage.getItem(ACTIVE_USER_KEY) as 'new' | 'demo') || 'demo'
}

export function setActiveUser(user: 'new' | 'demo') {
  localStorage.setItem(ACTIVE_USER_KEY, user)
}

export function getProfile(): UserProfile {
  const activeUser = getActiveUser()
  if (activeUser === 'demo') return demoProfile

  const stored = localStorage.getItem(PROFILE_KEY)
  if (stored) {
    try { return JSON.parse(stored) } catch { /* fall through */ }
  }
  return { ...emptyProfile }
}

export function saveProfile(profile: UserProfile) {
  localStorage.setItem(PROFILE_KEY, JSON.stringify(profile))
}

export function getChatHistory(): ChatMessage[] {
  const activeUser = getActiveUser()
  const key = activeUser === 'demo' ? `${CHAT_KEY}_demo` : CHAT_KEY
  const stored = localStorage.getItem(key)
  if (stored) {
    try { return JSON.parse(stored) } catch { /* fall through */ }
  }
  return []
}

export function saveChatHistory(messages: ChatMessage[]) {
  const activeUser = getActiveUser()
  const key = activeUser === 'demo' ? `${CHAT_KEY}_demo` : CHAT_KEY
  localStorage.setItem(key, JSON.stringify(messages))
}

export function clearNewUserData() {
  localStorage.removeItem(PROFILE_KEY)
  localStorage.removeItem(CHAT_KEY)
}
