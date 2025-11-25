import React, { useEffect, useState } from 'react'
import useSocket from '../../hooks/useSocket'
import AdvancedMap from '../../components/AdvancedMap'

export default function RideTracking(){
  const socket = useSocket()
  const riderId = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user'))._id : 'rider123'
  const [driverLocation, setDriverLocation] = useState({ lat:28.4595, lng:77.0266 })

  useEffect(()=>{
    if(!socket) return;
    socket.on(`location-update-${riderId}`, data => {
      setDriverLocation({ lat: data.lat, lng: data.lng })
    })
    return ()=> socket.off(`location-update-${riderId}`)
  },[socket])

  return (<div><h3 className="text-lg font-semibold mb-3">Live Ride Tracking</h3><div className="bg-white p-4 rounded shadow"><AdvancedMap driverLocation={driverLocation} destination={{ lat:28.4833, lng:77.1025 }} /></div></div>)
}
