require('dotenv/config')
const express = require('express')
import db from './lib/prisma.js'

const app = express()

app.use(express.json())


app.get('/todos', async (req, res) => {
  const todos = await db.todos.findMany({
    order: { id: 'asc'},
  })

  res.send(todos)
})

app.post('/todos', async (req, res) => {
  const { title } = req.body

  const todo = await db.todos.create({
    data: { title }
  })

  res.status(201).json(todo)
})

const PORT = process.env.PORT
app.listen(PORT, () => {
  console.log(`Server started in port ${PORT}`)
})
