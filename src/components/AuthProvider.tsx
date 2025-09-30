'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import Cookies from 'js-cookie'

interface User {
  id: string
  email: string
  name: string
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  signIn: (email: string, password: string) => Promise<boolean>
  signUp: (email: string, password: string, name: string) => Promise<boolean>
  signOut: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check if user is logged in on mount
    const token = Cookies.get('auth-token')
    const userData = Cookies.get('user-data')
    
    if (token && userData) {
      try {
        setUser(JSON.parse(userData))
      } catch (error) {
        console.error('Error parsing user data:', error)
        Cookies.remove('auth-token')
        Cookies.remove('user-data')
      }
    }
    setIsLoading(false)
  }, [])

  const signIn = async (email: string, password: string): Promise<boolean> => {
    try {
      // In production, this would call your Cloudflare Worker API
      // For demo purposes, we'll use mock authentication
      if (email && password) {
        const mockUser = {
          id: '1',
          email,
          name: email.split('@')[0]
        }
        
        // Set auth cookies (httpOnly in production)
        Cookies.set('auth-token', 'mock-jwt-token', { expires: 7 })
        Cookies.set('user-data', JSON.stringify(mockUser), { expires: 7 })
        
        setUser(mockUser)
        return true
      }
      return false
    } catch (error) {
      console.error('Sign in error:', error)
      return false
    }
  }

  const signUp = async (email: string, password: string, name: string): Promise<boolean> => {
    try {
      // In production, this would call your Cloudflare Worker API
      if (email && password && name) {
        const mockUser = {
          id: '1',
          email,
          name
        }
        
        Cookies.set('auth-token', 'mock-jwt-token', { expires: 7 })
        Cookies.set('user-data', JSON.stringify(mockUser), { expires: 7 })
        
        setUser(mockUser)
        return true
      }
      return false
    } catch (error) {
      console.error('Sign up error:', error)
      return false
    }
  }

  const signOut = () => {
    Cookies.remove('auth-token')
    Cookies.remove('user-data')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
