const http = require("http");

const PORT = 8000;

const server = http.createServer((req, res) => {
    if (req.url === "/") {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end("<h1>Welcome to My Home Page</h1><p>Name: Kemerson D. Fernandez</p><p>Section: IV-BSIT-C</p>");
    } 
    else if (req.url === "/about") {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end("<h1>About Page</h1><p>This is my Basic HTTP Server activity.</p>");
    } 
    else if (req.url === "/contact") {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end("<h1>Contact Page</h1><p>Contact: 23ln5170_ms@psu.edu.ph </p>");
    } 
    else {
        res.writeHead(404, { "Content-Type": "text/html" });
        res.end("<h1>404 - Page not found</h1>");
    }
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});