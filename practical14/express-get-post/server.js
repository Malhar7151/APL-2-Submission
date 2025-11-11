const express = require("express");
const app = express();

// Middleware to parse form and JSON data
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// GET Request (Display Form)
app.get("/", (req, res) => {
  res.send(`
    <h2>Express GET and POST Demo</h2>
    <form method="POST" action="/submit">
      <label>Name:</label>
      <input type="text" name="name" required />
      <br><br>
      <label>Email:</label>
      <input type="email" name="email" required />
      <br><br>
      <button type="submit">Submit</button>
    </form>
  `);
});

// POST Request (Receive Form Data)
app.post("/submit", (req, res) => {
  const { name, email } = req.body;
  res.send(`
    <h3>Form Submitted Successfully!</h3>
    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Email:</strong> ${email}</p>
    <a href="/">Back to Form</a>
  `);
});

// Start server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
