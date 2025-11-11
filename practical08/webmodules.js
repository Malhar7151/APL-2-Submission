//http module importing
const http = require("http");

//creating a web server
const server = http.createServer((req, res) => {

// header
  res.writeHead(200, { "Content-Type": "text/html" });

//checking of response and url
  if (req.url === "/") {
    res.write("<h1>Welcome to My Node.js Web Server</h1>");
    res.write("<p>This page is served using Node.js HTTP module.</p>");
  } else if (req.url === "/about") {
    res.write("<h1>About Us</h1>");
    res.write("<p>This is a simple demo to show Node.js web module.</p>");
  } else if (req.url === "/contact") {
    res.write("<h1>Contact Page</h1>");
    res.write("<p>Email: malharshinde122@gmail.com</p>");
  } else {
    res.writeHead(404, { "Content-Type": "text/html" });
    res.write("<h1>404 Page Not Found</h1>");
  }

//response end
  res.end();
});

//server active 
server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
