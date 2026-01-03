const http = require('http');

http.createServer((req, res) =>{
    const unauth = "/admin"
    const url = req.url

    if (url.startsWith(unauth)){
        console.log(`Security Checkpoint! Unautorized user trying to access ${url}`);
        res.writeHead(403,{"content-type": "text/plain"} )
        res.end("Forbidden");
    }
}).listen(8888);