"use client"

import type React from "react"

import { createContext, useContext, useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { getAuthToken, removeAuthToken, setAuthUser, setAuthToken } from "@/lib/auth"
import { api } from "@/lib/api-client"

interface User {
  name: any
  id: number
  full_name: string
  email: string
  department: string
  role: string
}

interface AuthContextType {
  user: User | null
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (
    fullName: string,
    email: string,
    password: string,
    passwordConfirmation: string,
    department: string,
    role: string, // Added role parameter
  ) => Promise<void>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const initAuth = async () => {
      const token = getAuthToken()
      console.log("[v0] Auth init - token exists:", !!token)

      if (token) {
        try {
          const response = await api.get<{ user: User }>("/me")
          console.log("[v0] Auth init - user loaded:", response.user)
          setUser(response.user)
          setAuthUser(response.user)
        } catch (error) {
          console.log("[v0] Auth init - token invalid, clearing")
          // Token is invalid, clear it
          removeAuthToken()
          setUser(null)
        }
      } else {
        console.log("[v0] Auth init - no token found")
      }
      setLoading(false)
    }

    initAuth()
  }, [])

  const login = async (email: string, password: string) => {
    const response = await api.post<{ user: User; token: string }>("/login", {
      email,
      password,
    })

    setAuthToken(response.token)
    setAuthUser(response.user)
    setUser(response.user)
  }

  const register = async (
    fullName: string,
    email: string,
    password: string,
    passwordConfirmation: string,
    department: string,
    role: string,
  ) => {
    const response = await api.post<{ user: User; token: string }>("/register", {
      full_name: fullName,
      email,
      password,
      password_confirmation: passwordConfirmation,
      department,
      role, // Include role in request
    })

    setAuthToken(response.token)
    setAuthUser(response.user)
    setUser(response.user)
  }

  const logout = async () => {
    try {
      await api.post("/logout")
    } catch (error) {
      // Continue with logout even if API call fails
    }

    removeAuthToken()
    setUser(null)
    router.push("/admin/login")
  }

  return <AuthContext.Provider value={{ user, loading, login, register, logout }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
