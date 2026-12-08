const Koa = require('koa')
const path = require('path')
const fs = require('fs')
const app = new Koa()
const PORT = process.env.PORT || 3001
const { randomUUID } = require('node:crypto')

const directory = path.join('/', 'usr', 'src', 'app', 'files')
const filePath = path.join(directory, 'temp.txt')

const randomString = randomUUID()

const getStringNow = async () => {
  const date = new Date().toISOString()
  const s = `${date}: ${randomString}`
  console.log(s)

  await new Promise(res => fs.mkdir(directory, () => res()))
  await fs.promises.writeFile(filePath, s, 'utf8')
}

app.use(async ctx => {
  getStringNow()
  ctx.status = 200
});

getStringNow()
setInterval(() => {
  getStringNow()
}, 5000)

app.listen(PORT)
