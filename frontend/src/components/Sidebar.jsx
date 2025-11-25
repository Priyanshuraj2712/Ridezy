import React from 'react'
import { NavLink } from 'react-router-dom'

export default function Sidebar({ links = [] }){
  return (
    <aside className="w-64 bg-white p-4 rounded shadow-sm">
      <ul className="space-y-2">
        {links.map(l => <li key={l.to}><NavLink to={l.to} className={({isActive}) => `block px-3 py-2 rounded ${isActive ? 'bg-indigo-50 font-semibold' : 'text-gray-600'}`}>{l.label}</NavLink></li>)}
      </ul>
    </aside>
  )
}
