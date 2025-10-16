import { createContext, useContext, useState } from "react"
import api from "./axios"
import {jwtDecode} from "jwt-decode"
import { useGlobal } from "./GlobalContext"

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const { setCurrUser, err, setErr } = useGlobal()
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user")
    return savedUser ? JSON.parse(savedUser) : null
  })

  // --- LOGIN ---
  const login = async (formData) => {
    try {
      const res = await api.post("/login/", formData)

      const token = res.data.access
      const decoded = jwtDecode(token)

      const userData = {
        id: decoded.user_id,
      }

      // Save basic info
      setUser(userData)
      localStorage.setItem("user", JSON.stringify(userData))
      localStorage.setItem("access", res.data.access)
      localStorage.setItem("refresh", res.data.refresh)

      // Fetch full user info and update global context
      const fullUser = await getUser(decoded.user_id)
      if (fullUser) {
        localStorage.setItem('currUser', JSON.stringify(fullUser))
        setCurrUser(fullUser)
      }
// console.log(currUser)
      return true
    } catch (err) {
      setErr(err.response?.data.detail || err.message)
      return false
    }
  }

  // --- GET USER INFO ---
  const getUser = async (user_id) => {
    try {
      const resp = await api.get(`users?id=${user_id}`)
      // Assuming API returns an array, pick the first element
      const data = resp.data
      return Array.isArray(data) ? data[0] : data
    } catch (err) {
      console.error("Failed to fetch user:", err.response?.data || err.message)
      return null
    }
  }

  // --- REGISTER ---
  const register = async ({ full_name, email, telephone, role, password }) => {
    try {
      await api.post("/users/", { full_name, email, telephone, role, password })
      // Auto-login using email + password
      return await login({ email, password })
    } catch (err) {
      console.error("Register failed:", err.response?.data || err.message)
      return false
    }
  }

  // --- LOGOUT ---
  const logout = () => {
    setUser(null)
    setCurrUser(null)
    localStorage.removeItem("user")
    localStorage.removeItem("access")
    localStorage.removeItem("refresh")
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
