import React from 'react'
import Sidebar from '../../components/Sidebar'
import { Routes, Route } from 'react-router-dom'
import BookRide from './BookRide'
import ComparePrices from './ComparePrices'
import PaymentOptions from './PaymentOptions'
import RideTracking from './RideTracking'

export default function RiderDashboard(){
  const links = [{to:'/rider',label:'Dashboard'},{to:'/rider/book',label:'Book a Ride'},{to:'/rider/compare',label:'Compare Prices'},{to:'/rider/payments',label:'Payment Options'},{to:'/rider/track',label:'Track Ride'}]
  return (<div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-6"><div className="md:col-span-1"><Sidebar links={links} /></div><div className="md:col-span-3"><Routes><Route index element={<div className="bg-white p-6 rounded shadow"><h3 className="text-lg font-semibold">Rider Home</h3><p className="mt-2 text-gray-600">Book & track rides.</p></div>} /><Route path="book" element={<BookRide/>} /><Route path="compare" element={<ComparePrices/>} /><Route path="payments" element={<PaymentOptions/>} /><Route path="track" element={<RideTracking/>} /></Routes></div></div>)
}
