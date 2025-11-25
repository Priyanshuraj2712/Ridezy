import React, { useState } from 'react'
import Card from '../../components/Card'
import { API } from '../../api/api'

export default function RegisterVehicle(){
  const [model,setModel]=useState(''); const [number,setNumber]=useState('')
  async function submit(e){ e.preventDefault(); try{ await API.post('/auth/register',{ name:'driver-demo', role:'driver', vehicle:{ model, number } }); alert('Vehicle registered (demo)') }catch(e){ alert('fail') } }
  return (<div><h3 className="text-lg font-semibold mb-3">Register Vehicle</h3><Card><form onSubmit={submit} className="space-y-3"><input value={model} onChange={e=>setModel(e.target.value)} placeholder="Model" className="p-2 border rounded w-full" /><input value={number} onChange={e=>setNumber(e.target.value)} placeholder="Number" className="p-2 border rounded w-full" /><button className="px-4 py-2 bg-green-600 text-white rounded">Register</button></form></Card></div>)
}
