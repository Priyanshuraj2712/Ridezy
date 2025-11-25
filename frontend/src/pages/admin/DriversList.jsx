import React, { useEffect, useState } from 'react'
import Card from '../../components/Card'
import { API } from '../../api/api'
export default function DriversList(){ const [drivers,setDrivers]=useState([]); useEffect(()=>{ API.get('/admin/users').then(r=> setDrivers(r.data.users.filter(u=>u.role==='driver'))).catch(()=>{}) },[]); return (<div><h3 className="text-lg font-semibold mb-3">Drivers</h3><div className="grid md:grid-cols-2 gap-3">{drivers.map(d=> (<Card key={d._id}><div className="font-medium">{d.name}</div><div className="text-sm text-gray-600">{d.vehicle?.model} - {d.vehicle?.number}</div></Card>))}</div></div>) }
