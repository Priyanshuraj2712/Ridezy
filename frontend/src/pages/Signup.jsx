import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Signup(){
  const [role, setRole] = useState('rider')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [vehicleModel, setVehicleModel] = useState('')
  const [vehicleNumber, setVehicleNumber] = useState('')
  const navigate = useNavigate()
  const { registerBackend } = useAuth()

  async function submit(e){ e.preventDefault(); try{ await registerBackend({ name, email, phone, password, role, vehicle: role==='driver' ? { model: vehicleModel, number: vehicleNumber } : undefined }); alert('Account created! Please login.'); navigate('/login') }catch(e){ alert('Signup failed') } }

  return (
    <div className="max-w-lg mx-auto mt-8">
      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-xl font-semibold mb-4">Sign up</h2>
        <form onSubmit={submit} className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} className="p-2 border rounded" />
            <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} className="p-2 border rounded" />
            <input placeholder="Phone" value={phone} onChange={e=>setPhone(e.target.value)} className="p-2 border rounded" />
            <input placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} className="p-2 border rounded" />
            <select value={role} onChange={e=>setRole(e.target.value)} className="p-2 border rounded">
              <option value="rider">Rider</option>
              <option value="driver">Driver</option>
            </select>
          </div>
          {role==='driver' && <div className="mt-2"><h4 className="text-sm font-medium">Vehicle Details</h4><input placeholder="Vehicle Model" value={vehicleModel} onChange={e=>setVehicleModel(e.target.value)} className="mt-2 p-2 border rounded w-full" /><input placeholder="Vehicle Number" value={vehicleNumber} onChange={e=>setVehicleNumber(e.target.value)} className="mt-2 p-2 border rounded w-full" /></div>}
          <button className="w-full py-2 rounded bg-green-600 text-white">Create account</button>
        </form>
      </div>
    </div>
  )
}
