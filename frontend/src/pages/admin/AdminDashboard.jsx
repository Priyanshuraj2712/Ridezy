import React from 'react'
import Sidebar from '../../components/Sidebar'
import { Routes, Route } from 'react-router-dom'
import RidersList from './RidersList'
import DriversList from './DriversList'
import MonitorRides from './MonitorRides'
import Earnings from './Earnings'
import Analytics from './Analytics'

export default function AdminDashboard(){
  const links = [{to:'/admin',label:'Dashboard'},{to:'/admin/riders',label:'Riders'},{to:'/admin/drivers',label:'Drivers'},{to:'/admin/rides',label:'Monitor Rides'},{to:'/admin/analytics',label:'Analytics'},{to:'/admin/earnings',label:'Earnings'}]
  return (<div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-6"><div className="md:col-span-1"><Sidebar links={links} /></div><div className="md:col-span-3"><Routes><Route index element={<div className="bg-white p-6 rounded shadow"><h3 className="text-lg font-semibold">Admin Home</h3></div>} /><Route path="riders" element={<RidersList/>} /><Route path="drivers" element={<DriversList/>} /><Route path="rides" element={<MonitorRides/>} /><Route path="analytics" element={<Analytics/>} /><Route path="earnings" element={<Earnings/>} /></Routes></div></div>)
}
