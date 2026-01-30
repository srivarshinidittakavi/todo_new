const express = require('express')
const app = express()

app.use(express.json())
app.use('/users', require('./routes/userRoutes'))
app.use('/todos', require('./routes/todoRoutes'))

module.exports = app
