import { Routes, Route, Navigate } from 'react-router-dom'
import { DashboardLayout } from '@/layouts/DashboardLayout'
import { MarketplaceFeed } from '@/features/marketplace/pages/Feed'
import { FavoritesPage } from '@/features/marketplace/pages/Favorites'
import { ProfilePage } from '@/features/profile/pages/Profile'
import { useAuthStore } from '@/store/useAuthStore'
import { LoginPage } from '@/features/auth/pages/Login'

import { InventoryPage } from '@/features/inventory/pages/Inventory'
import { ChatPage } from '@/features/chat/pages/Chat'
import { NetworkPage } from '@/features/social/pages/Network'
import { DealerProfilePage } from '@/features/social/pages/DealerProfile'

import { Toaster } from 'sonner'

function App() {
    const { user, isLoading } = useAuthStore()

    if (isLoading) {
        return null
    }

    if (!user) {
        return <LoginPage />
    }

    return (
        <div className="min-h-screen bg-zinc-50">
            <Toaster position="bottom-right" richColors expand={true} />
            <DashboardLayout>
                <Routes>
                    <Route path="/" element={<MarketplaceFeed />} />
                    <Route path="/favorites" element={<FavoritesPage />} />
                    <Route path="/settings" element={<ProfilePage />} />
                    <Route path="/inventory" element={<InventoryPage />} />
                    <Route path="/chat" element={<ChatPage />} />
                    <Route path="/chat/:identifier" element={<ChatPage />} />
                    <Route path="/network" element={<NetworkPage />} />
                    <Route path="/network/dealer/:username" element={<DealerProfilePage />} />
                    <Route path="/@:username" element={<DealerProfilePage />} />
                    <Route path="/:username" element={<DealerProfilePage />} />
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </DashboardLayout>
        </div>
    )
}

export default App
