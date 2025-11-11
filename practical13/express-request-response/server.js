const express = require("express");
const app = express();

// Middleware to parse JSON data
app.use(express.json());

// GET request
app.get("/", (req, res) => {
  res.send("<h2>Welcome to Express Request & Response Demo</h2>");
});

// http://localhost:3000/greet?name=Malhar
app.get("/greet", (req, res) => {
  const name = req.query.name || "Guest";
  res.send(`<h3>Hello ${name}! This is a GET request with Query Parameter.</h3>`);
});

// http://localhost:3000/user/25
app.get("/user/:id", (req, res) => {
  const userId = req.params.id;
  res.send(`<h3>Fetching data for User ID: ${userId}</h3>`);
});

// http://localhost:3000/info
app.get("/info", (req, res) => {
  res.json({
    method: req.method,
    url: req.url,
    message: "This is a JSON response from Express.",
  });
});

// Start server
app.listen(3000, () => {
  console.log("Server is running at http://localhost:3000");
});
