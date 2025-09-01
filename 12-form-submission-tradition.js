const express = require('express')
const app = express()

//static assets
app.use(express.static('./methods-public'))

// urlencoded parses incoming form data and puts it in req.body
// extended: false means it will not parse nested objects
app.use(express.urlencoded({ extended:false }))


app.post('/login', (req, res) =>{
    const {name} = req.body 
    if(name){
        return res.status(200).send(`<h1>Welcome ${name}</h1>`)
    }

    res.status(401).send('Please provide name.')
})

app.listen(5000, () =>{
    console.log('app running on port 5000');
    
})

