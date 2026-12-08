require('dotenv/config')
const path = require('path')
const fs = require('fs')
const axios = require('axios')
const express = require('express')
const app = express()

const directory = path.join('/', 'usr', 'src', 'app', 'files')
const filePath = path.join(directory, 'image.jpg')

const fileAvailable = async () => new Promise(res => {
  fs.stat(filePath, (err, stats) => {
    if (err || !stats) return res(false)

    const available = Date.now() - stats.mtimeMs < 10 * 60 * 1000
    return res(available)
  })
})

app.get('/image', async (req, res) => {
  if (await fileAvailable()) {
    res.sendFile(filePath)
    return
  }

  await new Promise(res => fs.mkdir(directory, (err) => res()))
  const response = await axios.get('https://picsum.photos/200', { responseType: 'stream' })
  response.data.pipe(fs.createWriteStream(filePath))

  res.sendFile(filePath)
})

app.get('/', (req, res) => {
  res.send(`<h1>Todo App</h1>
<img src='/image' alt='a random image'>
<p>DevOps with Kubernetes 2026</p>`)
})

const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
  console.log(`Server started in port ${PORT}`)
})
