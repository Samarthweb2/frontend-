import { useState, useCallback } from 'react'

export function useAuth() {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('auth_token') !== null
  })
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('user')
    return stored ? JSON.parse(stored) : null
  })

  const login = useCallback((email, password) => {
    // Mock login
    const token = 'mock-token-' + Date.now()
    const userData = { email, id: 1 }
    
    localStorage.setItem('auth_token', token)
    localStorage.setItem('user', JSON.stringify(userData))
    
    setIsAuthenticated(true)
    setUser(userData)
    
    return Promise.resolve(userData)
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem('auth_token')
    localStorage.removeItem('user')
    setIsAuthenticated(false)
    setUser(null)
  }, [])

  return {
    isAuthenticated,
    user,
    login,
    logout,
  }
}
