import React from 'react'
import Card from '../../components/Card'

export default function DriverPayments(){ const earnings=[{id:1,amount:500,date:'2025-11-10'},{id:2,amount:700,date:'2025-11-12'}]; const total=earnings.reduce((s,e)=>s+e.amount,0); return (<div><h3 className="text-lg font-semibold mb-3">Payments & Earnings</h3><Card><div className="font-semibold text-lg">Total: ₹{total}</div><div className="mt-3">{earnings.map(e=>(<div key={e.id} className="flex justify-between"><div>{e.date}</div><div>₹{e.amount}</div></div>))}</div></Card></div>) }
