require('dotenv/config')
const express = require('express')
const app = express()

app.use(express.json())

let todos = []

app.get('/todos', async (req, res) => {
  res.send(todos)
})

app.post('/todos', async (req, res) => {
  todos.push(req.body)
})

const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
  console.log(`Server started in port ${PORT}`)
})
