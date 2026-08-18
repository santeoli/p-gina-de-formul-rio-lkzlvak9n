import React, { createContext, useContext, useEffect, useState } from 'react'
import type { AuthModel } from 'pocketbase'
import pb from '@/lib/pocketbase/client'
import type { User } from '@/types'

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (email: string, pass: string) => Promise<void>
  signup: (name: string, email: string, pass: string) => Promise<void>
  logout: () => void
  refreshUser: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    if (pb.authStore.isValid && pb.authStore.record) {
      return pb.authStore.record as unknown as User
    }
    return null
  })
  const [isLoading, setIsLoading] = useState<boolean>(true)

  const mapAuthRecord = (record: AuthModel | null): User | null => {
    if (!record) return null
    return {
      id: record.id,
      email: record.email || '',
      name: (record.name as string) || '',
      avatar: (record.avatar as string) || '',
      created: record.created,
      updated: record.updated,
    }
  }

  const refreshUser = () => {
    if (pb.authStore.isValid && pb.authStore.record) {
      setUser(mapAuthRecord(pb.authStore.record))
    } else {
      setUser(null)
    }
  }

  useEffect(() => {
    refreshUser()
    setIsLoading(false)

    // Listen to authStore changes
    const unsubscribe = pb.authStore.onChange((_token, model) => {
      setUser(mapAuthRecord(model))
    })

    return () => {
      unsubscribe()
    }
  }, [])

  const login = async (email: string, pass: string) => {
    const authData = await pb.collection('users').authWithPassword(email.trim(), pass)
    setUser(mapAuthRecord(authData.record))
  }

  const signup = async (name: string, email: string, pass: string) => {
    // 1. Create user
    await pb.collection('users').create({
      name: name.trim(),
      email: email.trim(),
      password: pass,
      passwordConfirm: pass,
    })
    // 2. Auth with password
    const authData = await pb.collection('users').authWithPassword(email.trim(), pass)
    setUser(mapAuthRecord(authData.record))
  }

  const logout = () => {
    pb.authStore.clear()
    setUser(null)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user && pb.authStore.isValid,
        isLoading,
        login,
        signup,
        logout,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
