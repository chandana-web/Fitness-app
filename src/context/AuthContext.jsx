import { createContext, useContext, useEffect, useState } from 'react'
import { toast } from 'react-toastify'

const AuthContext = createContext(null)

const USERS_KEY = 'fitzz-users'
const SESSION_KEY = 'fitzz-session'

function loadUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || []
  } catch {
    return []
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

const defaultProfile = {
  goal: 'Build muscle',
  dailyCalorieTarget: 2200,
  weightKg: 70,
  heightCm: 175,
  favoriteExercises: [],
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const saved = localStorage.getItem(SESSION_KEY)
    if (saved) setUser(JSON.parse(saved))
    setLoading(false)
  }, [])

  const persistSession = (u) => {
    setUser(u)
    localStorage.setItem(SESSION_KEY, JSON.stringify(u))
  }

  const register = ({ name, email, password }) => {
    const users = loadUsers()
    if (users.some((u) => u.email === email)) {
      toast.error('An account with that email already exists.')
      return { ok: false }
    }
    const newUser = {
      id: crypto.randomUUID(),
      name,
      email,
      password, // demo-only; a real backend would hash this
      profile: { ...defaultProfile },
      createdAt: new Date().toISOString(),
    }
    saveUsers([...users, newUser])
    persistSession(sanitize(newUser))
    toast.success(`Welcome to SB Fitzz, ${name}!`)
    return { ok: true }
  }

  const login = ({ email, password }) => {
    const users = loadUsers()
    const found = users.find((u) => u.email === email && u.password === password)
    if (!found) {
      toast.error('Invalid email or password.')
      return { ok: false }
    }
    persistSession(sanitize(found))
    toast.success(`Welcome back, ${found.name.split(' ')[0]}!`)
    return { ok: true }
  }

  const logout = () => {
    localStorage.removeItem(SESSION_KEY)
    setUser(null)
    toast.info('Signed out. See you at the next set 💪')
  }

  const updateProfile = (patch) => {
    if (!user) return
    const users = loadUsers()
    const idx = users.findIndex((u) => u.id === user.id)
    if (idx === -1) return
    users[idx].profile = { ...users[idx].profile, ...patch }
    saveUsers(users)
    persistSession(sanitize(users[idx]))
    toast.success('Profile updated.')
  }

  const toggleFavorite = (exerciseId) => {
    if (!user) {
      toast.info('Log in to save favorites.')
      return
    }
    const favs = user.profile.favoriteExercises || []
    const next = favs.includes(exerciseId)
      ? favs.filter((id) => id !== exerciseId)
      : [...favs, exerciseId]
    updateProfile({ favoriteExercises: next })
  }

  return (
    <AuthContext.Provider
      value={{ user, loading, register, login, logout, updateProfile, toggleFavorite }}
    >
      {children}
    </AuthContext.Provider>
  )
}

function sanitize(u) {
  const { password, ...rest } = u
  return rest
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
