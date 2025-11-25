import React from 'react'
import Sidebar from '../../components/Sidebar'
import { Routes, Route } from 'react-router-dom'
import RegisterVehicle from './RegisterVehicle'
import RideRequests from './RideRequests'
import DriverPayments from './DriverPayments'
import GPSMonitoring from './GPSMonitoring'
import AIPredictions from './AIPredictions'

export default function DriverDashboard(){
  const links = [{to:'/driver',label:'Dashboard'},{to:'/driver/register',label:'Register Vehicle'},{to:'/driver/requests',label:'Ride Requests'},{to:'/driver/payments',label:'Payments'},{to:'/driver/gps',label:'GPS Monitor'},{to:'/driver/ai',label:'Fuel Predictions'}]
  return (<div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-6"><div className="md:col-span-1"><Sidebar links={links} /></div><div className="md:col-span-3"><Routes><Route index element={<div className="bg-white p-6 rounded shadow"><h3 className="text-lg font-semibold">Driver Home</h3></div>} /><Route path="register" element={<RegisterVehicle/>} /><Route path="requests" element={<RideRequests/>} /><Route path="payments" element={<DriverPayments/>} /><Route path="gps" element={<GPSMonitoring/>} /><Route path="ai" element={<AIPredictions/>} /></Routes></div></div>)
}
