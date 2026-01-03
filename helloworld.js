const http = require('http');
const server = http.createServer(
    (req, res) => {
        console.log(`Request recieved ${req.method} ${req.url}`);
        
        res.setHeader('content-Type', 'text/plain');

        if(req.url === '/'){
            res.statusCode = 200;
            res.end("Welcome to the home page!");
        }
        else if(req.url === '/about'){
            res.statusCode = 200;
            res.end("Welcome to the about page!");
        }
        else{
            res.statusCode = 404;
            res.end('404: Page not found');
        }
    }
);

const PORT = 3000;
server.listen((PORT), () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});