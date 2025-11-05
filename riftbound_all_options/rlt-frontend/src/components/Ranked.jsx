import React, { useState } from 'react'
import DB from '../utils/dbPlaceholder'

export default function Ranked({ user }){
  const [opponentEmail, setOpponentEmail] = useState('')

  if(!user) return <div className="p-4">Bitte anmelden, um Ranked-Funktionen zu nutzen.</div>

  function reportWin(){
    alert('Match gemeldet (Demo). Elo wird auf dem Server berechnet.')
  }

  return (
    <div className="p-4 border rounded">
      <h3 className="font-semibold">Ranked - Spiele melden</h3>
      <div className="mt-2">Dein Elo: <strong>{user.elo}</strong></div>
      <div className="mt-3">
        <input value={opponentEmail} onChange={e=>setOpponentEmail(e.target.value)} className="p-2 border rounded w-full" placeholder="Gegner Email" />
        <div className="flex gap-2 mt-2">
          <button onClick={reportWin} className="px-3 py-1 btn-gold rounded">Gewonnen - melden</button>
        </div>
      </div>
    </div>
  )
}
