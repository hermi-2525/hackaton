import { create } from 'zustand'
import type { User, UserRole } from '@/types'

interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  activeRole: UserRole | null
  login: (user: User, token: string) => void
  logout: () => void
  updateUser: (user: Partial<User>) => void
  switchRole: (role: UserRole) => void
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  token: localStorage.getItem('token'),
  isAuthenticated: !!localStorage.getItem('token'),
  activeRole: (localStorage.getItem('activeRole') as UserRole) || null,
  login: (user, token) => {
    localStorage.setItem('token', token)
    const defaultRole = user.roles[0] || 'tenant'
    localStorage.setItem('activeRole', defaultRole)
    set({ user, token, isAuthenticated: true, activeRole: defaultRole })
  },
  logout: () => {
    localStorage.removeItem('token')
    localStorage.removeItem('activeRole')
    set({ user: null, token: null, isAuthenticated: false, activeRole: null })
  },
  updateUser: (userData) =>
    set((state) => ({
      user: state.user ? { ...state.user, ...userData } : null,
    })),
  switchRole: (role) => {
    const { user } = get()
    if (user && user.roles.includes(role)) {
      localStorage.setItem('activeRole', role)
      set({ activeRole: role })
    }
  },
}))
