const Koa = require('koa')
const path = require('path')
const fs = require('fs')
const axios = require('axios')
const app = new Koa()
const PORT = process.env.PORT || 3000

const directory = path.join('/', 'usr', 'src', 'app', 'files')
const filePath = path.join(directory, 'temp.txt')
const informationPath = path.join(directory, 'information.txt')

const pingPong = axios.create({ baseURL: process.env.PING_PONG_URL})

app.use(async ctx => {
  const info = await fs.promises.readFile(informationPath, 'utf8')

  const log = await fs.promises.readFile(filePath, 'utf8')

  const { data: pings } = await pingPong.get('/pings')

  ctx.body = [
    `file content: ${info}`,
    `env variable: MESSAGE=${process.env.MESSAGE}`,
    log,
    pings
  ].join('\n')
  ctx.status = 200
});

console.log('Started')

app.listen(PORT)
