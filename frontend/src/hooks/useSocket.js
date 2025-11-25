import { useEffect, useRef } from 'react'
import { io } from 'socket.io-client'

export default function useSocket() {
  const socketRef = useRef(null)
  useEffect(() => {
    socketRef.current = io(import.meta.env.VITE_API_BASE ? import.meta.env.VITE_API_BASE.replace('/api','') : 'http://localhost:5000')
    return () => socketRef.current?.disconnect()
  }, [])

  return socketRef.current
}
