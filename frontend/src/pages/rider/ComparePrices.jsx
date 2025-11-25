import React from 'react'
import Card from '../../components/Card'
export default function ComparePrices(){ const opts=[{name:'Standard',price:120,eta:'15 mins'},{name:'CarPool',price:60,eta:'20 mins'},{name:'Premium',price:200,eta:'12 mins'}]; return (<div><h3 className="text-lg font-semibold mb-3">Compare Prices</h3><div className="grid md:grid-cols-3 gap-3">{opts.map(o=>(<Card key={o.name}><div className="font-medium">{o.name}</div><div className="text-sm text-gray-600">ETA: {o.eta}</div><div className="mt-2 font-semibold">₹{o.price}</div></Card>))}</div></div>) }
