require('dotenv/config')
const express = require('express')
const app = express()

app.use(express.json())

let todos = []

app.get('/todos', async (req, res) => {
  res.send(todos)
})

app.post('/todos', async (req, res) => {
  const { title } = req.body
  todos.push(title)
  res.sendStatus(201)
})

const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
  console.log(`Server started in port ${PORT}`)
})
