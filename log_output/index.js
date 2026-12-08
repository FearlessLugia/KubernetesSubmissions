import 'dotenv/config'
import express from 'express'
import { v4 as uuidv4 } from 'uuid'

const app = express()
const randomString = uuidv4()

app.get('/', (req, res) => {
  res.send(getStringNow())
})

const getStringNow = () => {
  const date = new Date().toISOString()
  return `${date}: ${randomString}`
}

console.log(getStringNow())
setInterval(() => {
  console.log(getStringNow())
}, 5000)

const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
  console.log(`Server started in port ${PORT}`)
})

