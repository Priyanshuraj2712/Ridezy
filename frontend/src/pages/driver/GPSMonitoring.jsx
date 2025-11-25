import React, { useEffect, useState } from 'react'
import useSocket from '../../hooks/useSocket'
import AdvancedMap from '../../components/AdvancedMap'

export default function GPSMonitoring(){
  const socket = useSocket()
  const [location, setLocation] = useState({ lat:28.4595, lng:77.0266 })
  const driverId = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user'))._id : 'driver123'
  const riderId = 'rider123' // demo: you would get the rider id from the matched ride

  useEffect(()=>{
    if(!socket) return;
    socket.emit('driver-join', { driverId })
    const id = navigator.geolocation.watchPosition(pos => {
      const lat = pos.coords.latitude; const lng = pos.coords.longitude;
      setLocation({ lat, lng })
      socket.emit('driver-location', { driverId, riderId, lat, lng })
    }, err => console.log('gps err', err), { enableHighAccuracy:true, maximumAge:0, timeout:5000 })

    return ()=> navigator.geolocation.clearWatch(id)
  },[socket])

  return (<div><h3 className="text-lg font-semibold mb-3">Driver Live GPS</h3><AdvancedMap driverLocation={location} destination={{ lat:28.4833, lng:77.1025 }} /></div>)
}
