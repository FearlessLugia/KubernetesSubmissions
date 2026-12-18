const Koa = require('koa')
const app = new Koa()
const PORT = process.env.PORT || 3000

app.use(async ctx => {
  if (ctx.path === '/healthz') {
    ctx.status = 200
    return
  }

  ctx.body = process.env.GREETING || 'Hello'
  ctx.status = 200
});

console.log('Started')

app.listen(PORT)
