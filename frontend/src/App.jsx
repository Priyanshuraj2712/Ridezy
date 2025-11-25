import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Login from './pages/Login'
import Signup from './pages/Signup'
import NotFound from './pages/NotFound'
import OTPSend from './pages/OTPSend'
import OTPVerify from './pages/OTPVerify'
import RiderDashboard from './pages/rider/RiderDashboard'
import DriverDashboard from './pages/driver/DriverDashboard'
import AdminDashboard from './pages/admin/AdminDashboard'

export default function App(){
  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="container mx-auto px-4 py-6">
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/login" element={<Login/>} />
          <Route path="/signup" element={<Signup/>} />

          <Route path="/rider/*" element={<RiderDashboard/>} />
          <Route path="/driver/*" element={<DriverDashboard/>} />
          <Route path="/admin/*" element={<AdminDashboard/>} />
          <Route path="/otp/send" element={<OTPSend/>} />
          <Route path="/otp/verify" element={<OTPVerify/>} />
          <Route path="*" element={<NotFound/>} />
        </Routes>
      </div>
    </div>
  )
}
