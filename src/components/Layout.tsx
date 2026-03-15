import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { MapPin, MessageCircle, Search, Bell, User, Compass } from 'lucide-react'
import { cn } from '@/lib/utils'

const navItems = [
  { path: '/', label: '首页' },
  { path: '/discover', label: '发现' },
  { path: '/discover', label: '附近' },
]

export function Layout() {
  const location = useLocation()
  const navigate = useNavigate()
  const isDetail = location.pathname.startsWith('/restaurant/')

  return (
    <div className="min-h-screen bg-background">
      {!isDetail && (
        <header className="sticky top-0 z-50 w-full bg-card/90 backdrop-blur-md border-b border-border">
          <div className="max-w-5xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
            {/* Logo */}
            <div
              className="flex items-center gap-2.5 shrink-0 cursor-pointer group"
              onClick={() => navigate('/')}
            >
              <div className="w-9 h-9 rounded-2xl bg-primary flex items-center justify-center shadow-sm shadow-primary/30 group-hover:shadow-primary/50 transition-shadow">
                <MapPin className="w-4.5 h-4.5 text-primary-foreground" strokeWidth={2.5} fill="rgba(255,255,255,0.25)" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-base font-black text-foreground tracking-tight">去哪吃</span>
                <span className="text-[10px] text-primary font-medium tracking-widest">AI 美食助手</span>
              </div>
            </div>

            {/* Center nav */}
            <nav className="hidden md:flex items-center gap-1">
              {navItems.map(item => {
                const active = item.path === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(item.path)
                return (
                  <button
                    key={item.label}
                    onClick={() => navigate(item.path)}
                    className={cn(
                      'px-4 py-2 rounded-lg text-sm font-medium transition-colors',
                      active && item.label === (location.pathname === '/' ? '首页' : location.pathname.startsWith('/discover') ? '发现' : '')
                        ? 'bg-accent text-accent-foreground'
                        : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
                    )}
                  >
                    {item.label}
                  </button>
                )
              })}
            </nav>

            {/* Right actions */}
            <div className="flex items-center gap-2">
              <button
                className="w-9 h-9 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                aria-label="搜索"
              >
                <Search className="w-[18px] h-[18px]" />
              </button>
              <button
                onClick={() => navigate('/chat')}
                className="w-9 h-9 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                aria-label="AI 聊聊"
              >
                <MessageCircle className="w-[18px] h-[18px]" />
              </button>
              <button
                className="w-9 h-9 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                aria-label="通知"
              >
                <Bell className="w-[18px] h-[18px]" />
              </button>
              <div className="w-px h-5 bg-border mx-1" />
              <button
                onClick={() => navigate('/profile')}
                className="flex items-center gap-2 pl-1 pr-3 py-1.5 rounded-full bg-secondary hover:bg-accent transition-colors"
              >
                <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center">
                  <User className="w-3.5 h-3.5 text-primary-foreground" />
                </div>
                <span className="text-sm font-medium text-foreground hidden sm:block">小陈</span>
              </button>
            </div>
          </div>

          {/* Mobile bottom nav */}
          <div className="md:hidden flex border-t border-border">
            {[
              { path: '/', label: '首页', icon: MapPin },
              { path: '/discover', label: '发现', icon: Compass },
              { path: '/chat', label: '聊聊', icon: MessageCircle },
              { path: '/profile', label: '我的', icon: User },
            ].map(item => {
              const active = item.path === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(item.path)
              return (
                <button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  className={cn(
                    'flex-1 flex flex-col items-center gap-0.5 py-2 text-[11px] transition-colors',
                    active ? 'text-primary' : 'text-muted-foreground'
                  )}
                >
                  <item.icon className="w-4.5 h-4.5" strokeWidth={active ? 2.5 : 2} />
                  {item.label}
                </button>
              )
            })}
          </div>
        </header>
      )}

      <main>
        <Outlet />
      </main>
    </div>
  )
}
