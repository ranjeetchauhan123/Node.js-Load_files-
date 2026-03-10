const http = require('http')
const fs = require('fs')
const path = require('path')

const server = http.createServer((req, res) => {
    const filePath = path.join(__dirname, 'folder', 'index.html',)
    fs.readFile(filePath, (err, data) => {

        if (req.url === '/') {
            if (err) {
                res.writeHead(500, { 'content-type': 'text/html' })
                res.end('server error')
            }
            else {
                res.writeHead(200, { 'content-type': 'text/html' })
                res.end(data)
            }
        }
        else if (req.url === '/style.css') {
            const cssPath = path.join(__dirname, 'folder', 'style.css',)
            fs.readFile(cssPath, (err, data) => {
                if (err) {
                    res.writeHead(500, { 'content-type': 'text/css' })
                    res.end('css not found')
                }
                else {
                    res.writeHead(200, { 'content-type': 'text/css' })
                    res.end(data)
                }
            })
        }
        else if (req.url === '/script.js') {
            const scriptPath = path.join(__dirname, 'folder', 'script.js',)
            fs.readFile(scriptPath, (err, data) => {
                if (err) {
                    res.writeHead(500, { 'content-type': 'text/js' })
                    res.end('javaScript not found')
                }
                else {
                    res.writeHead(200, { 'content-type': 'text/js' })
                    res.end(data)
                }
            })

        }
        else {
            res.end()
        }
    })

})
server.listen(3000, () => {
    console.log('server is running 3000');
})