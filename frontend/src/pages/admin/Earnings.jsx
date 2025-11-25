import React, { useEffect, useState } from 'react'
import Card from '../../components/Card'
import { API } from '../../api/api'
export default function Earnings(){ const [data,setData]=useState([]); useEffect(()=>{ API.get('/admin/earnings').then(r=> setData(r.data.earnings)).catch(()=>{}) },[]); return (<div><h3 className="text-lg font-semibold mb-3">Driver Earnings</h3><div className="grid md:grid-cols-2 gap-3">{data.map(d=> (<Card key={d._id}><div className="font-medium">{d.name}</div><div>Balance: ₹{d.balance}</div></Card>))}</div></div>) }
