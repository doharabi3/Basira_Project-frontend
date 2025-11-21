// Location: C:\Dan_WS\Basira_Project_V3.0\frontend/src/context/AuthContext.tsx

import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { User } from '../types'

interface AuthContextType {
  user: User | null
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (email: string, password: string, name: string) => Promise<void>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Mock authentication for Stage 1
    const mockUser = localStorage.getItem('mockUser')
    if (mockUser) {
      setUser(JSON.parse(mockUser))
    }
    setLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    // Mock login for Stage 1
    const mockUser: User = {
      uid: '123',
      email,
      displayName: 'مستخدم تجريبي',
      photoURL: null,
      createdAt: new Date(),
      settings: {
        language: 'ar',
        reciter: 'Alafasy',
        playbackSpeed: 1,
        theme: 'light',
        notifications: true
      },
      stats: {
        totalRecordings: 0,
        averageScore: 0,
        streakDays: 0,
        lastActive: new Date()
      }
    }
    localStorage.setItem('mockUser', JSON.stringify(mockUser))
    setUser(mockUser)
  }

  const register = async (email: string, password: string, name: string) => {
    // Mock register for Stage 1
    const mockUser: User = {
      uid: '123',
      email,
      displayName: name,
      photoURL: null,
      createdAt: new Date(),
      settings: {
        language: 'ar',
        reciter: 'Alafasy',
        playbackSpeed: 1,
        theme: 'light',
        notifications: true
      },
      stats: {
        totalRecordings: 0,
        averageScore: 0,
        streakDays: 0,
        lastActive: new Date()
      }
    }
    localStorage.setItem('mockUser', JSON.stringify(mockUser))
    setUser(mockUser)
  }

  const logout = async () => {
    localStorage.removeItem('mockUser')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}