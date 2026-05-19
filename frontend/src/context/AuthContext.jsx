import { useState } from 'react'
import { AuthContext } from './authContext'

export default function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('token'))
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('user')
    return stored ? JSON.parse(stored) : null
  })

  const updateToken = (nextToken) => {
    setToken(nextToken)
    if (nextToken) {
      localStorage.setItem('token', nextToken)
    } else {
      localStorage.removeItem('token')
    }
  }

  const updateUser = (nextUser) => {
    setUser(nextUser)
    if (nextUser) {
      localStorage.setItem('user', JSON.stringify(nextUser))
    } else {
      localStorage.removeItem('user')
    }
  }

  const logout = () => {
    updateToken(null)
    updateUser(null)
  }

  const value = {
    token,
    user,
    setToken: updateToken,
    setUser: updateUser,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
