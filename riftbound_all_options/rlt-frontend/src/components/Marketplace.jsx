import React from 'react'

export default function Marketplace({ shop }){
  const items = [
    { id:'i1', name:'Riftbound Booster', qty:12, shop:'Mystic Cards Zurich' },
    { id:'i2', name:'Riftbound Prime', qty:3, shop:"Dragon's Hoard TCG" }
  ]
  return (
    <div className="p-4 border rounded">
      <h3 className="font-semibold">Marktplatz</h3>
      {shop && <div className="mt-2 mb-2">Aktueller Laden: <strong>{shop.name}</strong></div>}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {items.map(it=>(
          <div key={it.id} className="p-2 border rounded">
            <div className="font-medium">{it.name}</div>
            <div className="text-sm">Von: {it.shop}</div>
            <div className="text-sm">Anzahl: {it.qty}</div>
            <div className="mt-2">
              <button onClick={()=>alert('Tausch-Anfrage gesendet (Demo)')} className="px-2 py-1 border rounded">Tauschen / Anfragen</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
