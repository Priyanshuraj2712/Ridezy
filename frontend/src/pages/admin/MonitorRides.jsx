import React, { useEffect, useState } from 'react'
import Card from '../../components/Card'
import { API } from '../../api/api'
export default function MonitorRides(){ const [rides,setRides]=useState([]); useEffect(()=>{ API.get('/admin/rides').then(r=> setRides(r.data.rides)).catch(()=>{}) },[]); return (<div><h3 className="text-lg font-semibold mb-3">Monitor Rides</h3><div className="space-y-3">{rides.map(r=> (<Card key={r._id}><div className="flex justify-between"><div><div className="font-medium">{r.from} → {r.to}</div><div className="text-sm text-gray-600">{r.type}</div></div><div className="text-right">₹{r.price}</div></div></Card>))}</div></div>) }
