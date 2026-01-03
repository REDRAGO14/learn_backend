const http = require("http")

function startServer(){
function onRequest(req, res){
    res.writeHead(200, {"content-type": "text/plain"});
    res.write("Hello From Our Server Module");
    res.end();
}
http.createServer(onRequest).listen(8888);

console.log("Server is Running on lochalhost port 8888");
}

exports.startServer = startServer;