import React, { useState, useEffect } from 'react'
import Header from './components/Header'
import ShopSelector from './components/ShopSelector'
import Marketplace from './components/Marketplace'
import ShopDashboard from './components/ShopDashboard'
import Auth from './components/Auth'
import Ranked from './components/Ranked'
import Leaderboard from './components/Leaderboard'
import { apiGet } from './utils/api'

export default function App(){
  const [user, setUser] = useState(null)
  const [nav, setNav] = useState('home')
  const [selectedShop, setSelectedShop] = useState(null)

  useEffect(()=>{
    const token = localStorage.getItem('rlt_token')
    if (token) { apiGet('/me').then(r=> setUser(r.data)).catch(()=> localStorage.removeItem('rlt_token')) }
  },[])

  return (
    <div className="min-h-screen">
      <div className="max-w-6xl mx-auto">
        <Header user={user} setNav={setNav} nav={nav} />
        <main className="p-6">
          {!user && <Auth onAuth={setUser} />}
          {nav==='home' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div><ShopSelector onSelect={setSelectedShop} /></div>
              <div className="md:col-span-2">
                <Marketplace shop={selectedShop} />
                <div className="mt-4"><Leaderboard /></div>
              </div>
            </div>
          )}

          {nav==='shops' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div><ShopSelector onSelect={(s)=>{ setSelectedShop(s); setNav('shops') }} /></div>
              <div><ShopDashboard shop={selectedShop} /></div>
            </div>
          )}

          {nav==='ranked' && <Ranked user={user} />}
          {nav==='leaderboard' && <Leaderboard />}
        </main>
      </div>
    </div>
  )
}
