require('dotenv/config')
const path = require('path')
const fs = require('fs')
const axios = require('axios')
const express = require('express')
const app = express()

let isHealthy = true

app.use((req, res, next) => {
  if (!isHealthy && req.path !== '/healthz') {
    return res.status(503).send(`
      <h1>System Failure. </h1>
      <p>The Todo App is currently unhealthy. Please wait for recovery. </p>
    `)
  }

  next()
})

app.post('/break-app', async (req, res) => {
  isHealthy = false
  res.sendStatus(200)
})

app.get('/healthz', (req, res) => {
  if (!isHealthy) {
    return res.status(500).json({ status: "unhealthy" })
  }

  return res.status(200).json({ status: "ok" })
})

app.use(express.static(path.join(__dirname, 'public')))

const directory = process.env.IMAGE_DIR
const filePath = path.join(directory, 'image.jpg')

const fileAvailable = async () => new Promise(res => {
  fs.stat(filePath, (err, stats) => {
    if (err || !stats) return res(false)

    const available = Date.now() - stats.mtimeMs < Number(process.env.IMAGE_CACHE_TTL_MS)
    return res(available)
  })
})

app.get('/image', async (req, res) => {
  if (await fileAvailable()) {
    res.sendFile(filePath)
    return
  }

  await new Promise(res => fs.mkdir(directory, () => res()))
  const response = await axios.get(process.env.IMAGE_URL, { responseType: 'stream' })
  response.data.pipe(fs.createWriteStream(filePath))

  res.sendFile(filePath)
})

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'))
})

const PORT = process.env.PORT
app.listen(PORT, () => {
  console.log(`Server started in port ${PORT}`)
})
