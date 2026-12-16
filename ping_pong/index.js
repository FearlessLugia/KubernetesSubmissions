import 'dotenv/config'
import express from 'express'
import db from './lib/prisma.js'

const app = express()

// health check
app.get('/', (req, res) => {
  res.sendStatus(200)
})

app.get('/pingpong', async (req, res) => {
  const counter = await db.counter.upsert({
    where: { id: 1 },
    update: { count: { increment: 1 } },
    create: { id: 1, count: 0 }
  })

  res.send(`pong ${counter.count}`)
})

app.get('/pings', async (req, res) => {
  const counter = await db.counter.findUnique({
    where: { id: 1 },
  })

  res.send(`Ping / Pongs: ${counter?.count ?? 0}`)
})

const PORT = process.env.PORT
app.listen(PORT, () => {
  console.log(`Server started in port ${PORT}`)
})
