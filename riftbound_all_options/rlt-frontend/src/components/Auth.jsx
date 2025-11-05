import React, { useState } from 'react'
import axios from 'axios'

export default function Auth({ onAuth }){
  const [phase, setPhase] = useState('login')
  const [email, setEmail] = useState('')
  const [pw, setPw] = useState('')
  const [phone, setPhone] = useState('')
  const [otp, setOtp] = useState('')

  async function register(){
    try{
      const res = await axios.post('/api/auth/register', { email, password: pw, phone })
      alert('Verification SMS gesendet — prüfe Dein Telefon')
      setPhase('verify')
    }catch(e){ alert(e.response?.data?.message || e.message) }
  }
  async function verify(){
    try{
      await axios.post('/api/auth/verify', { email, code: otp })
      const r = await axios.post('/api/auth/login', { email, password: pw })
      localStorage.setItem('rlt_token', r.data.token)
      onAuth(r.data.user)
    }catch(e){ alert(e.response?.data?.message || e.message) }
  }
  async function login(){
    try{
      const r = await axios.post('/api/auth/login', { email, password: pw })
      localStorage.setItem('rlt_token', r.data.token)
      onAuth(r.data.user)
    }catch(e){ alert(e.response?.data?.message || e.message) }
  }

  return (
    <div className="p-6 border rounded max-w-md mx-auto mt-8 bg-black/40">
      <h2 className="text-lg mb-4">{phase==='login' ? 'Anmelden' : 'Registrieren'}</h2>
      <div className="flex flex-col gap-2">
        <input value={email} onChange={e=>setEmail(e.target.value)} className="p-2 border rounded bg-transparent" placeholder="Email" />
        <input value={pw} onChange={e=>setPw(e.target.value)} className="p-2 border rounded bg-transparent" placeholder="Passwort" type="password" />
        {phase==='register' && (
          <input value={phone} onChange={e=>setPhone(e.target.value)} className="p-2 border rounded bg-transparent" placeholder="Telefonnummer (+41...)" />
        )}

        {phase==='verify' && (
          <>
            <input value={otp} onChange={e=>setOtp(e.target.value)} className="p-2 border rounded bg-transparent" placeholder="SMS Code" />
            <button onClick={verify} className="mt-2 px-3 py-1 btn-gold rounded">Verifizieren & Anmelden</button>
          </>
        )}

        <div className="flex gap-2 mt-2">
          {phase==='login' ? (
            <>
              <button onClick={login} className="px-3 py-1 btn-gold rounded">Anmelden</button>
              <button onClick={()=>setPhase('register')} className="px-3 py-1 border rounded">Registrieren</button>
            </>
          ) : (
            <>
              <button onClick={register} className="px-3 py-1 btn-gold rounded">Registrieren</button>
              <button onClick={()=>setPhase('login')} className="px-3 py-1 border rounded">Zurück</button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
