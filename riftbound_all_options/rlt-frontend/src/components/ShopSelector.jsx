import React from 'react'

export default function ShopSelector({ onSelect }){
  const demoShops = [
    { id:'shop-1', name:"Dragon's Hoard TCG" },
    { id:'shop-2', name:"Mystic Cards Zurich" },
    { id:'shop-3', name:"Epic Battles Basel" }
  ]
  return (
    <div className="p-4 border rounded">
      <h3 className="font-semibold">Wähle einen Laden</h3>
      <ul className="mt-2 space-y-2">
        {demoShops.map(s=>(
          <li key={s.id} className="flex justify-between items-center border p-2 rounded">
            <div>{s.name}</div>
            <button onClick={()=>onSelect(s)} className="px-2 py-1 border rounded">Auswählen</button>
          </li>
        ))}
      </ul>
    </div>
  )
}
