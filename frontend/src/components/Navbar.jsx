import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar(){
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  function doLogout(){ logout(); navigate('/login') }
  return (
    <nav className="bg-white shadow">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold">RideShare</Link>
        <div className="flex items-center gap-3">
          {user ? <>
            <span className="text-sm text-gray-600">{user.name} ({user.role})</span>
            <button onClick={doLogout} className="px-3 py-1 bg-red-500 text-white rounded text-sm">Logout</button>
          </> : <>
            <Link to="/login" className="px-3 py-1 bg-blue-600 text-white rounded text-sm">Login</Link>
            <Link to="/signup" className="px-3 py-1 border rounded text-sm">Sign up</Link>
          </>}
        </div>
      </div>
    </nav>
  )
}
