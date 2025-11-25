import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Login(){
  const [role, setRole] = useState('rider')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()
  const { loginBackend } = useAuth()

  async function submit(e){ e.preventDefault(); try{ await loginBackend({ email, password }); navigate(`/${role}`) }catch(e){ alert('Login failed') } }

  return (
    <div className="max-w-md mx-auto mt-8">
      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-xl font-semibold mb-4">Login</h2>
        <form onSubmit={submit} className="space-y-3">
          <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} className="w-full p-2 border rounded" />
          <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} className="w-full p-2 border rounded" />
          <select value={role} onChange={e=>setRole(e.target.value)} className="w-full p-2 border rounded">
            <option value="rider">Rider</option>
            <option value="driver">Driver</option>
            <option value="admin">Admin</option>
          </select>
          <button className="w-full py-2 rounded bg-indigo-600 text-white">Login</button>
        </form>
      </div>
    </div>
  )
}
