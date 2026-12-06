const express = require('express')

const app = express()
const port = 3000


app.use('/', require('./routes/static'))
app.use('/api/v1', require('./api/v1/jokes'))

app.listen(port, () => {
  console.log(`joke-api listening at http://localhost:${port}`)
})