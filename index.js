const express = require('express')
const app = express()
const port = 3000

app.use(express.json())

const pqrsRouter = require('./router/pqrs.router.js')
app.use('/pqrs', pqrsRouter)

app.get('/', (req, res) => {
  res.send('Bienvenido al sistema')
})

app.listen(port, () => {
  console.log(`tengo un servidor con el puerto ---> ${port}`)
})