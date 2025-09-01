const express = require('express')
const app = express()

// req => middleware => res
// middleware
// express takes care of req,res, next

const logger = (req, res, next) => {
    const method = req.method
    const url = req.url
    const year = new Date().getFullYear()

    console.log(method, url, year)

    // Either you send respone (terminate) or pass it to next route
    // res.send('Testing')
    next() 
}

app.get('/', logger, (req, res) =>{
    res.send('Home')
})

app.get('/about', logger, (req, res) =>{
    res.send('About')
})

app.listen(5000, () => {
  console.log('Server is listening on port 5000....')
})