const express = require('express')
const path = require('path')

const app = express()

// setup static and middleware
app.use(express.static('./public'))

// res.sendFile() automatically detects the file's MIME type (like text/html, text/css, application/javascript)
// res.sendFile() requires an absolute path to locate the file.
app.get('/', (req, res) => {
  res.sendFile(path.resolve(__dirname, './navbar-app/index.html')) // sending back html
})

app.all('{*any}', (req, res) => {
  res.status(404).send('resource not found')
})

app.listen(5000, () => {
  console.log('server is listening on port 5000....')
})

// res.send() Sends a plain text
// res.sendFile(path)	Sends a file as the response
// res.json()	Sends a JSON response
// res.end()	Ends the response
// res.redirect()