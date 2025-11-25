import React, { useEffect, useState } from 'react'
import Card from '../../components/Card'
import { API } from '../../api/api'

export default function RideRequests(){
  const [requests, setRequests] = useState([])
  useEffect(()=>{ API.get('/drivers/requests').then(r=> setRequests(r.data.rides)).catch(()=>{}) },[])
  async function accept(id){ try{ await API.post(`/drivers/accept/${id}`); alert('Accepted') }catch(e){ alert('fail') } }
  return (<div><h3 className="text-lg font-semibold mb-3">Incoming Ride Requests</h3><div className="space-y-3">{requests.map(r=>(<Card key={r._id}><div className="flex justify-between"><div><div className="font-medium">{r.from} → {r.to}</div><div className="text-sm text-gray-600">{r.type}</div></div><div className="flex gap-2"><button onClick={()=>accept(r._id)} className="px-3 py-1 rounded bg-green-600 text-white">Accept</button></div></div></Card>))}</div></div>)
}
