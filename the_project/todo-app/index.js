require('dotenv/config')
const path = require('path')
const fs = require('fs')
const axios = require('axios')
const express = require('express')
const app = express()

app.use(express.static(path.join(__dirname, 'public')))

const directory = path.join('/', 'usr', 'src', 'app', 'files')
const filePath = path.join(directory, 'image.jpg')

const fileAvailable = async () => new Promise(res => {
  fs.stat(filePath, (err, stats) => {
    if (err || !stats) return res(false)

    const available = Date.now() - stats.mtimeMs < 10 * 60 * 1000
    return res(available)
  })
})

const picsum = axios.create({baseURL: process.env.IMAGE_URL})

app.get('/image', async (req, res) => {
  if (await fileAvailable()) {
    res.sendFile(filePath)
    return
  }

  await new Promise(res => fs.mkdir(directory, () => res()))
  const response = await picsum.get('/200', { responseType: 'stream' })
  response.data.pipe(fs.createWriteStream(filePath))

  res.sendFile(filePath)
})

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'))
})

const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
  console.log(`Server started in port ${PORT}`)
})
