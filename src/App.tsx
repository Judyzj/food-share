import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { HomePage } from './pages/HomePage'
import { ChatPage } from './pages/ChatPage'
import { ProfilePage } from './pages/ProfilePage'
import { DiscoverPage } from './pages/DiscoverPage'
import { BuddyPage } from './pages/BuddyPage'
import { RestaurantPage } from './pages/RestaurantPage'
import { Layout } from './components/Layout'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/chat" element={<ChatPage />} />
          <Route path="/discover" element={<DiscoverPage />} />
          <Route path="/buddy" element={<BuddyPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/restaurant/:id" element={<RestaurantPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
