const http = require("http");
const fs = require("fs");

// Create a simple HTML file dynamically
fs.writeFileSync("index.html", "<h2>Welcome to Node.js Web Module Demo</h2>");

// Create server
const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html" });

  if (req.url === "/") {
    const data = fs.readFileSync("index.html");
    res.end(data);
  } else if (req.url === "/about") {
    res.end("<h2>This is the About page served through Node.js web module.</h2>");
  } else {
    res.end("<h3>404 - Page Not Found</h3>");
  }
});

// Start server
server.listen(3000, () => {
  console.log("Server started at http://localhost:3000");
});
