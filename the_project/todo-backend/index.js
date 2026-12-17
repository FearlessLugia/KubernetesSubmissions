import 'dotenv/config'
import express from 'express'
import db from './lib/prisma.js'

const app = express()

app.use(express.json())

// health check
app.get('/', (req, res) => {
  res.sendStatus(200)
})

app.get('/readyz', async (req, res) => {
  try {
    await db.todo.findFirst()

    res.sendStatus(200)
  } catch {
    res.sendStatus(500)
  }
})

app.get('/healthz', (req, res) => {
  res.sendStatus(200)
})

app.get('/todos', async (req, res) => {
  const todos = await db.todo.findMany({
    orderBy: { id: 'asc'},
  })

  res.send(todos)
})

app.post('/todos', async (req, res) => {
  const { title } = req.body

  if (title.length > 140) {
    console.log(`Rejected todo: ${title}`)
    return res.status(400).send('Todo is too long')
  }

  const todo = await db.todo.create({
    data: { title }
  })
  console.log(`Created todo: ${title}`)

  res.status(201).json(todo)
})

app.put('/todos/:id', async (req, res) => {
  const id = Number(req.params.id)

  if (!Number.isInteger(id) || id < 1) {
    return res.sendStatus(400)
  }

  const existing = await db.todo.findUnique({ where: { id } })
  if (!existing) {
    return res.sendStatus(404)
  }

  if (existing.done) {
    return res.json(existing)
  }

  const updated = await db.todo.update({
    where: { id },
    data: { done: true }
  })

  res.json(updated)
})

const PORT = process.env.PORT
app.listen(PORT, () => {
  console.log(`Server started in port ${PORT}`)
})
