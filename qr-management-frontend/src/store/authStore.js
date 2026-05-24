import create from 'zustand'

export const useAuthStore = create((set) => ({
  user: null,
  isAuthenticated: false,
  token: null,

  login: (email, password) => {
    // Mock login
    const token = 'mock-token-' + Date.now()
    const user = { email, id: 1 }
    
    set({
      user,
      token,
      isAuthenticated: true,
    })
  },

  logout: () => {
    set({
      user: null,
      token: null,
      isAuthenticated: false,
    })
  },

  setUser: (user) => {
    set({ user })
  },

  setToken: (token) => {
    set({ token })
  },
}))
