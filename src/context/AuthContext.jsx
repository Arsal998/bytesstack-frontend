import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)

  const login = (email, password) => {
    setUser({ id: 1, name: 'Alex Johnson', email, avatar: null, role: 'Admin' })
    return true
  }
  const signup = (name, email) => {
    setUser({ id: 1, name, email, avatar: null, role: 'Admin' })
    return true
  }
  const logout = () => setUser(null)

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
