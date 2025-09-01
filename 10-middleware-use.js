const express = require('express')
const app = express()


const logger = require('./logger')
const authorize = require('./authorize')
  

// app.use('/api', logger) - only run for routes that start with /api
// app.use([logger, authorize])- using multiple middleware for all routes


app.get('/', (req, res) => {
  res.send('Home')
})

app.get('/about', (req, res) => {
  res.send('About')
})

app.get('/api/products', (req, res) => {
  res.send('Products')
})

// if you want to user two middleware on only one route
app.get('/api/items', [logger, authorize], (req, res) => {
  console.log("User: ", req.user)
  res.send('Items')
})

app.listen(5000, () => {
  console.log('Server is listening on port 5000....')
})