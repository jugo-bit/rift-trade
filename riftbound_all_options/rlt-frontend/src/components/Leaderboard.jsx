import React from 'react'

export default function Leaderboard(){
  const demo = [
    {email:'alice@example.com', elo:1400},
    {email:'bob@example.com', elo:1300},
    {email:'carol@example.com', elo:1250},
  ]
  return (
    <div className="p-4 border rounded">
      <h3 className="font-semibold">Leaderboard</h3>
      <ol className="mt-3 space-y-2">
        {demo.map((u,idx)=>(
          <li key={u.email} className={`p-2 border rounded flex justify-between ${idx<3? 'bg-yellow-50':''}`}>
            <div>{idx+1}. {u.email}</div>
            <div className="font-semibold">{u.elo}</div>
          </li>
        ))}
      </ol>
    </div>
  )
}
