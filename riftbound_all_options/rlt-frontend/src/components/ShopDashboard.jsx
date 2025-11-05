import React from 'react'

export default function ShopDashboard({ shop }){
  if(!shop) return <div className="p-4">Wähle zuerst einen Laden aus.</div>
  return (
    <div className="p-4 border rounded">
      <h3 className="font-semibold">Dashboard — {shop.name}</h3>
      <div className="mt-3">
        <div className="font-medium">Inventar</div>
        <div className="mt-2">(Shop-Inventar UI kommt hierhin)</div>
      </div>
      <div className="mt-4">
        <div className="font-medium">Turniere</div>
        <div className="mt-2">(Turnier-Management UI kommt hierhin)</div>
      </div>
    </div>
  )
}
