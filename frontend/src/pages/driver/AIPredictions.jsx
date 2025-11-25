import React from 'react'
import Card from '../../components/Card'
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from 'recharts'
const sample=[{day:'Mon',fuel:60},{day:'Tue',fuel:58},{day:'Wed',fuel:55},{day:'Thu',fuel:50},{day:'Fri',fuel:48}]
export default function AIPredictions(){ return (<div><h3 className="text-lg font-semibold mb-3">Fuel & Mileage Predictions</h3><Card><div style={{width:'100%',height:300}}><ResponsiveContainer><LineChart data={sample}><CartesianGrid strokeDasharray="3 3"/><XAxis dataKey="day"/><YAxis/><Tooltip/><Line type="monotone" dataKey="fuel" stroke="#8884d8" strokeWidth={2}/></LineChart></ResponsiveContainer></div><div className="mt-4 text-sm text-gray-600">This chart is a placeholder for AI predictions.</div></Card></div>) }
