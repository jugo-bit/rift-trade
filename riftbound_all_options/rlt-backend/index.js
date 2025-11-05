const express = require('express')
const cors = require('cors')
const bodyParser = require('body-parser')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs')
const twilio = require('twilio')
const fs = require('fs')

require('dotenv').config()
const app = express()
app.use(cors())
app.use(bodyParser.json())

const PORT = process.env.PORT || 4000
const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret'

// Very small file-based user store for prototype/demo. Replace with a DB in production.
const DB_FILE = './db.json'
function readDB(){ try{ return JSON.parse(fs.readFileSync(DB_FILE)) }catch(e){ return { users: [], shops: [], matches: [] } } }
function writeDB(data){ fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2)) }

// Twilio client (if credentials provided)
let twClient = null
if (process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN){ twClient = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN) }

// register -> create user, send verification SMS via Twilio Verify or Messaging
app.post('/api/auth/register', async (req, res)=>{
  const { email, password, phone } = req.body
  if (!email || !password || !phone) return res.status(400).json({ message: 'Missing fields' })
  const db = readDB()
  if (db.users.find(u=>u.email===email)) return res.status(400).json({ message: 'Email exists' })
  const hashed = await bcrypt.hash(password, 10)
  const verificationCode = Math.floor(100000 + Math.random()*900000).toString()
  const user = { id: Date.now().toString(), email, password: hashed, phone, verified: false, verificationCode, elo: 1000 }
  db.users.push(user)
  writeDB(db)

  // send SMS (demo) — in production use Twilio Verify or similar
  if (twClient){
    try{
      await twClient.messages.create({ body: `Your Riftbound Local code: ${verificationCode}`, from: process.env.TWILIO_FROM || '+1234567890', to: phone })
    }catch(e){ console.error('Twilio send failed', e.message) }
  } else {
    console.log('SMS code (dev):', verificationCode)
  }

  res.json({ message: 'ok' })
})

app.post('/api/auth/verify', (req,res)=>{
  const { email, code } = req.body
  const db = readDB()
  const u = db.users.find(x=>x.email===email)
  if (!u) return res.status(400).json({ message: 'User not found' })
  if (u.verificationCode === code){ u.verified = true; u.verificationCode = null; writeDB(db); return res.json({ message: 'verified' }) }
  return res.status(400).json({ message: 'Invalid code' })
})

app.post('/api/auth/login', async (req,res)=>{
  const { email, password } = req.body
  const db = readDB()
  const u = db.users.find(x=>x.email===email)
  if (!u) return res.status(400).json({ message: 'User not found' })
  const ok = await bcrypt.compare(password, u.password)
  if (!ok) return res.status(400).json({ message: 'Invalid credentials' })
  if (!u.verified) return res.status(400).json({ message: 'Phone not verified' })
  const token = jwt.sign({ id: u.id, email: u.email }, JWT_SECRET, { expiresIn: '30d' })
  res.json({ token, user: { id: u.id, email: u.email, elo: u.elo } })
})

// middleware to protect routes
function authMiddleware(req,res,next){ const auth = req.headers.authorization; if (!auth) return res.status(401).json({ message: 'No token' }); const token = auth.replace('Bearer ',''); try{ const data = jwt.verify(token, JWT_SECRET); req.user = data; next() }catch(e){ return res.status(401).json({ message: 'Invalid token' }) } }

app.get('/api/me', authMiddleware, (req,res)=>{
  const db = readDB()
  const u = db.users.find(x=>x.id===req.user.id)
  if(!u) return res.status(404).json({ message: 'Not found' })
  res.json({ id: u.id, email: u.email, elo: u.elo })
})

// lightweight endpoint for reporting ranked match (server-side Elo update with bonus)
app.post('/api/match/report', authMiddleware, (req,res)=>{
  const { opponentId, winnerId } = req.body
  const db = readDB()
  const a = db.users.find(x=>x.id===winnerId)
  const b = db.users.find(x=>x.id===opponentId)
  if (!a || !b) return res.status(400).json({ message: 'Players not found' })

  // compute multiplier for beating top10
  const sorted = [...db.users].sort((x,y)=> y.elo - x.elo)
  const top10 = sorted.slice(0,10).map(x=>x.id)
  const multiplier = top10.includes(opponentId) ? 1.5 : 1

  function expected(rA, rB){ return 1/(1+Math.pow(10,(rB-rA)/400)) }
  const K = 32 * multiplier
  const eA = expected(a.elo, b.elo)
  const eB = expected(b.elo, a.elo)
  const newA = Math.round(a.elo + K*(1 - eA))
  const newB = Math.round(b.elo + K*(0 - eB))
  a.elo = newA; b.elo = newB
  db.matches = db.matches || []
  db.matches.push({ id: Date.now().toString(), date: new Date().toISOString(), winnerId: a.id, loserId: b.id, eloBeforeWinner: a.elo, eloBeforeLoser: b.elo, eloAfterWinner: newA, eloAfterLoser: newB, multiplier })
  writeDB(db)
  res.json({ message: 'ok', a:{id:a.id, elo:newA}, b:{id:b.id, elo:newB}, multiplier })
})

// shops endpoints (basic)
app.get('/api/shops', (req,res)=>{
  const db = readDB()
  res.json(db.shops || [])
})
app.post('/api/shops/:id/inventory', authMiddleware, (req,res)=>{
  const { id } = req.params
  const { item } = req.body
  const db = readDB()
  const shop = db.shops.find(s=>s.id===id)
  if(!shop) return res.status(404).json({ message:'Shop not found' })
  shop.inventory = shop.inventory || []
  shop.inventory.push(item)
  writeDB(db)
  res.json({ message:'ok' })
})

// simple seed endpoint (dev only)
app.post('/api/seed', (req,res)=>{
  const seed = {
    users: [
      { id:'u1', email:'alice@example.com', password:'', phone:'+41123456789', verified:true, elo:1400 },
      { id:'u2', email:'bob@example.com', password:'', phone:'+41123456780', verified:true, elo:1300 },
    ],
    shops: [
      { id:'shop-1', name:"Dragon's Hoard TCG", lat:47.3769, lon:8.5417, inventory:[{id:'r1',name:'Riftbound: Prime', qty:3}], tournaments:[{id:'t1',date:'2025-11-16',name:'Weekly Draft'}] },
      { id:'shop-2', name:'Mystic Cards Zurich', lat:47.378, lon:8.54, inventory:[{id:'r2',name:'Riftbound: Booster', qty:12}], tournaments:[] }
    ],
    matches: []
  }
  writeDB(seed)
  res.json({ message:'seeded' })
})

app.listen(PORT, ()=> console.log('RLT backend running on', PORT))
