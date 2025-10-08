const http = require('http');

const a = http.createServer(function (req, res) {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end('<h1>Hello World</h1>');
});

a.listen(3000, function() {
    console.log("Server running at http://localhost:3000/");
});
