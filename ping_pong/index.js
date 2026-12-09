import 'dotenv/config'
import express from 'express'
import fs from 'fs'
import path from 'path'

const app = express()

let count = 0

const directory = path.join('/', 'usr', 'src', 'app', 'files')
const filePath = path.join(directory, 'pingpong.txt')

app.get('/pingpong', async (req, res) => {
  const s = `pong ${count}`

  // await new Promise(res => fs.mkdir(directory, () => res()))
  // await fs.promises.writeFile(filePath, `Ping / Pongs: ${count}`, 'utf8')

  count++
  res.send(s)
})

app.get('/pings', (req, res) => {
  res.send(`Ping / Pongs: ${count}`)
})

const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
  console.log(`Server started in port ${PORT}`)
})
