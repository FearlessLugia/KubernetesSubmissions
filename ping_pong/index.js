import 'dotenv/config'
import express from 'express'

const app = express()

let count = 0

app.get('/pingpong', (req, res) => {
  const s = `pong ${count}`
  count++

  res.send(s)
})

const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
  console.log(`Server started in port ${PORT}`)
})
