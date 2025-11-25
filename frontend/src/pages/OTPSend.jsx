// frontend/src/pages/OTPSend.jsx
import React, { useState } from 'react';
import { API } from '../api/api';
import { useNavigate } from 'react-router-dom';

export default function OTPSend(){
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function submit(e){
    e.preventDefault();
    if(!phone) return alert('Enter phone');
    setLoading(true);
    try{
      const res = await API.post('/auth/send-otp', { phone });
      // response includes mode: 'demo' or 'twilio'
      alert('OTP sent. In demo mode OTP is logged in server console.');
      // pass phone to verify page via state or query
      navigate('/otp/verify', { state: { phone } });
    }catch(err){
      alert(err?.response?.data?.error || 'Failed to send OTP');
    }finally{ setLoading(false); }
  }

  return (
    <div className="max-w-md mx-auto mt-8">
      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-lg font-semibold mb-4">Get OTP</h2>
        <form onSubmit={submit} className="space-y-3">
          <input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="+919812345678" className="w-full p-2 border rounded" />
          <button className="w-full py-2 rounded bg-indigo-600 text-white">{loading ? 'Sending...' : 'Send OTP'}</button>
        </form>
      </div>
    </div>
  );
}
