// navbar app
const http = require('http')
const {readFileSync} = require('fs')

// get all files
const homePage = readFileSync('./nav-bar/index.html')
const homeStyles = readFileSync('./nav-bar/styles.css')
const homeImage = readFileSync('./nav-bar/logo.svg')
const homeLogic = readFileSync('./nav-bar/browser-app.js')

const server = http.createServer((req, res) =>{
    const url = req.url
    
    // home page
    if(url === '/'){
        res.writeHead(200, {'content-type' : 'text/html'})
        res.write(homePage)
        res.end()
    }

    // styles
    else if(url === '/styles.css'){
        res.writeHead(200, {'content-type' : 'text/css'})
        res.write(homeStyles)
        res.end()
    }

    // logo
    else if(url === '/logo.svg'){
        res.writeHead(200, {'content-type': 'image/svg+xml'})
        res.write(homeImage)
        res.end()
    }

    // logic
    else if(url === '/browser-app.js'){
        res.writeHead(200, {'content-type': 'text/javascript'})
        res.write(homeLogic)
        res.end()
    }

    // 404
    else {
        res.writeHead(404, {'content-type': 'text/html'})
        res.write('<h2> Page Not Found </h2>')
        res.end()
    }
})

server.listen(5000)