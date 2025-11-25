import React, { useEffect, useState } from 'react'
import Card from '../../components/Card'
import { API } from '../../api/api'
export default function RidersList(){ const [riders,setRiders]=useState([]); useEffect(()=>{ API.get('/admin/users').then(r=> setRiders(r.data.users.filter(u=>u.role==='rider'))).catch(()=>{}) },[]); return (<div><h3 className="text-lg font-semibold mb-3">Riders</h3><div className="grid md:grid-cols-2 gap-3">{riders.map(r=> (<Card key={r._id}><div className="font-medium">{r.name}</div><div className="text-sm text-gray-600">{r.phone}</div></Card>))}</div></div>) }
