import React from 'react'

export default function Header({ user, setNav, nav }){
  return (
    <header className="flex items-center justify-between p-4 border-b border-gray-800 header-gradient">
      <h1 className="text-2xl font-bold text-[var(--rlt-gold)]">Riftbound Local</h1>
      <nav className="flex gap-3">
        <button onClick={()=>setNav('home')} className={`px-3 py-1 rounded ${nav==='home'?'bg-[var(--rlt-violet)]':''}`}>Home</button>
        <button onClick={()=>setNav('market')} className={`px-3 py-1 rounded ${nav==='market'?'bg-[var(--rlt-violet)]':''}`}>Marktplatz</button>
        <button onClick={()=>setNav('ranked')} className={`px-3 py-1 rounded ${nav==='ranked'?'bg-[var(--rlt-violet)]':''}`}>Ranked</button>
        <button onClick={()=>setNav('leaderboard')} className={`px-3 py-1 rounded ${nav==='leaderboard'?'bg-[var(--rlt-violet)]':''}`}>Leaderboard</button>
        <button onClick={()=>setNav('shops')} className={`px-3 py-1 rounded ${nav==='shops'?'bg-[var(--rlt-violet)]':''}`}>Shops</button>
      </nav>
      <div className="flex items-center gap-3">
        {user ? <div className="text-sm">{user.email} • Elo: {user.elo}</div> : <div className="text-sm opacity-70">Nicht angemeldet</div>}
      </div>
    </header>
  )
}
