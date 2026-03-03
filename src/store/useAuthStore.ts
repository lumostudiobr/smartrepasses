import { create } from 'zustand'
import { supabase } from '@/lib/supabase'
import { User } from '@supabase/supabase-js'

interface AuthState {
    user: User | null
    profile: any | null
    isLoading: boolean
    setUser: (user: User | null) => void
    setProfile: (profile: any | null) => void
    signOut: () => Promise<void>
}

export const useAuthStore = create<AuthState>((set) => ({
    user: null,
    profile: null,
    isLoading: true,
    setUser: (user) => set({ user }),
    setProfile: (profile) => set({ profile, isLoading: false }),
    signOut: async () => {
        await supabase.auth.signOut()
        set({ user: null, profile: null, isLoading: false })
    },
}))
