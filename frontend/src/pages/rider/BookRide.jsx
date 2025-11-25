import React, { useState } from 'react'
import Card from '../../components/Card'
import { API } from '../../api/api'

export default function BookRide(){
  const [from,setFrom]=useState(''); const [to,setTo]=useState(''); const [type,setType]=useState('Cab'); const [selected,setSelected]=useState(null)
  function estimate(){ const price = type==='Cab'?120:60; setSelected({price,eta:'15 mins'}) }
  async function book(){ if(!selected){ alert('Estimate first'); return } try{ await API.post('/riders/request',{ from,to,type,price:selected.price }); alert('Ride requested') }catch(e){ alert('Booking failed') } }
  return (<div><h3 className="text-lg font-semibold mb-3">Book a Ride</h3><Card><div className="grid md:grid-cols-3 gap-3"><input placeholder="Pickup" value={from} onChange={e=>setFrom(e.target.value)} className="p-2 border rounded" /><input placeholder="Drop" value={to} onChange={e=>setTo(e.target.value)} className="p-2 border rounded" /><select value={type} onChange={e=>setType(e.target.value)} className="p-2 border rounded"><option>Cab</option><option>CarPool</option></select></div><div className="mt-3 flex gap-2"><button onClick={estimate} className="px-4 py-2 rounded bg-indigo-600 text-white">Estimate</button><button onClick={book} className="px-4 py-2 rounded bg-green-600 text-white">Book Now</button></div>{selected && <div className="mt-4">Price: ₹{selected.price} • ETA: {selected.eta}</div>}</Card></div>)
}
