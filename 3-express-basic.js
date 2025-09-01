// const app = require('express')()
const express = require('express')
const app = express()

// home page
app.get('/', (req, res) =>{
    console.log('user hit the resource');
    res.status(200).send('Home Page')
})

// app.about
app.get('/about',(req, res) =>{
    res.status(200).send('About Page')
})

// 404
app.all('{*any}', (req, res) =>{
    res.status(404).send('<h1> Page not Found</h1>')
})
app.listen(5000, () =>{
    console.log('server listening on port 5000');
})