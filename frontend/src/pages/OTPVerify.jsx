// frontend/src/pages/OTPVerify.jsx
import React, { useEffect, useState } from 'react';
import { API } from '../api/api';
import { useLocation, useNavigate } from 'react-router-dom';

export default function OTPVerify(){
  const loc = useLocation();
  const nav = useNavigate();
  const phoneFromState = loc.state?.phone || '';
  const [phone, setPhone] = useState(phoneFromState);
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(()=> { if(!phone && !phoneFromState) { alert('No phone provided. Go back to request OTP.'); nav('/otp/send'); }}, []);

  async function submit(e){
    e.preventDefault();
    setLoading(true);
    try{
      // action can be 'login' or 'register'; choose based on UI flow
      const res = await API.post('/auth/verify-otp', { phone, code, action: 'login' });
      if(res.data.ok && res.data.token){
        localStorage.setItem('token', res.data.token);
        localStorage.setItem('user', JSON.stringify(res.data.user));
        alert('Logged in');
        nav('/'); // or role specific route
      } else if(res.data.ok && !res.data.token){
        // OTP valid but user not found (server returned user:null)
        // redirect to signup or create user flow
        alert('OTP verified. No account found — please complete registration.');
        nav('/signup', { state: { phone } });
      } else {
        alert(res.data.error || 'Verification failed');
      }
    }catch(err){
      alert(err?.response?.data?.error || 'OTP verification failed');
    }finally{ setLoading(false); }
  }

  return (
    <div className="max-w-md mx-auto mt-8">
      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-lg font-semibold mb-4">Verify OTP</h2>
        <form onSubmit={submit} className="space-y-3">
          <input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="Phone" className="w-full p-2 border rounded" />
          <input value={code} onChange={e=>setCode(e.target.value)} placeholder="Enter OTP" className="w-full p-2 border rounded" />
          <button className="w-full py-2 rounded bg-green-600 text-white">{loading ? 'Verifying...' : 'Verify & Continue'}</button>
        </form>
      </div>
    </div>
  );
}
