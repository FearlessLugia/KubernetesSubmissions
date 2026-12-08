const Koa = require('koa')
const path = require('path')
const fs = require('fs')
const app = new Koa()
const PORT = process.env.PORT || 3000

const directory = path.join('/', 'usr', 'src', 'app', 'files')
const filePath = path.join(directory, 'temp.txt')
const pingpongPath = path.join(directory, 'pingpong.txt')

app.use(async ctx => {
  ctx.body = await fs.promises.readFile(filePath, 'utf8')

  try {
    const pingpong = await fs.promises.readFile(pingpongPath, 'utf8')
    ctx.body += `\n${pingpong}`
  } catch (err) {
    if (err.code !== 'ENOENT') throw err
  }

  ctx.status = 200
});

console.log('Started')

app.listen(PORT)
