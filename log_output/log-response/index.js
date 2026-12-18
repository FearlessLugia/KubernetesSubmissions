const Koa = require('koa')
const path = require('path')
const fs = require('fs')
const axios = require('axios')
const app = new Koa()
const PORT = process.env.PORT || 3000

const directory = process.env.FILE_DIR
const filePath = path.join(directory, 'temp.txt')
const informationPath = path.join(directory, 'information.txt')

const pingPong = axios.create({ baseURL: process.env.PING_PONG_URL})

app.use(async ctx => {
  if (ctx.path === '/healthz') {
    try {
      await pingPong.get('/pings')
      ctx.status = 200
    } catch {
      ctx.status = 503
    }

    return
  }

  const info = await fs.promises.readFile(informationPath, 'utf8')

  const log = await fs.promises.readFile(filePath, 'utf8')

  const { data: pings } = await pingPong.get('/pings')

  const output = [
    `file content: ${info}`,
    `env variable: MESSAGE=${process.env.MESSAGE}`,
    log,
    pings,
  ]

  if (process.env.GREETER_URL) {
    const greeter = axios.create({ baseURL: process.env.GREETER_URL })
    const { data: greeting } = await greeter.get('/')

    output.push(`greetings: ${greeting}`)
  }

  ctx.body = output.join('\n')
  ctx.status = 200
});

console.log('Started')

app.listen(PORT)
