import React from 'react'
import Card from '../../components/Card'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
export default function Analytics(){ const sample=[{name:'Mon',val:40},{name:'Tue',val:30},{name:'Wed',val:50}]; return (<div><h3 className="text-lg font-semibold mb-3">Analytics</h3><Card><div style={{width:'100%',height:300}}><ResponsiveContainer><BarChart data={sample}><XAxis dataKey='name'/><YAxis/><Tooltip/><Bar dataKey='val' fill='#8884d8'/></BarChart></ResponsiveContainer></div></Card></div>) }
