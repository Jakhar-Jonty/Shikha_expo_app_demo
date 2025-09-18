
import { createContext, useContext, useState, type ReactNode } from "react"

export type UserRole = "admin" | "teacher" | "student"

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  batches?: string[]
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
  switchRole: (role: UserRole) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Dummy users for demo
const dummyUsers: User[] = [
  {
    id: "1",
    name: "Admin User",
    email: "admin@siksha.com",
    role: "admin",
  },
  {
    id: "2",
    name: "John Teacher",
    email: "teacher@siksha.com",
    role: "teacher",
    batches: ["batch1", "batch2"],
  },
  {
    id: "3",
    name: "Jane Student",
    email: "student@siksha.com",
    role: "student",
    batches: ["batch1"],
  },
]

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)

  const login = async (email: string, password: string): Promise<boolean> => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const foundUser = dummyUsers.find((u) => u.email === email)
    if (foundUser && password === "password") {
      setUser(foundUser)
      return true
    }
    return false
  }

  const logout = () => {
    setUser(null)
  }

  const switchRole = (role: UserRole) => {
    const roleUser = dummyUsers.find((u) => u.role === role)
    if (roleUser) {
      setUser(roleUser)
    }
  }

  return <AuthContext.Provider value={{ user, login, logout, switchRole }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
