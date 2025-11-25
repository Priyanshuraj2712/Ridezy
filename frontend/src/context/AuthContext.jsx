import React, { createContext, useContext, useState, useEffect } from 'react'
import { API } from '../api/api'

const AuthContext = createContext()

export function useAuth(){ return useContext(AuthContext) }

export function AuthProvider({ children }){
  const [user, setUser] = useState(null)
  useEffect(() => {
    const s = localStorage.getItem('user')
    if (s) setUser(JSON.parse(s))
  }, [])

  async function loginBackend({ email, password }){
    const res = await API.post('/auth/login', { email, password })
    localStorage.setItem('token', res.data.token)
    localStorage.setItem('user', JSON.stringify(res.data.user))
    setUser(res.data.user)
    return res.data.user
  }

  async function registerBackend(payload){
    await API.post('/auth/register', payload)
  }

  function logout(){
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setUser(null)
  }
  async function sendOtp(phone){
  const res = await API.post('/auth/send-otp', { phone });
  return res.data;
}

async function verifyOtp({ phone, code, action='login' }){
  const res = await API.post('/auth/verify-otp', { phone, code, action });
  // If server returns token, store it
  if(res.data && res.data.token){
    localStorage.setItem('token', res.data.token);
    localStorage.setItem('user', JSON.stringify(res.data.user));
    setUser(res.data.user);
  }
  return res.data;
}

  return (
    <AuthContext.Provider value={{ user, loginBackend, registerBackend, logout, sendOtp, verifyOtp }}>
      {children}
    </AuthContext.Provider>
  )
}
