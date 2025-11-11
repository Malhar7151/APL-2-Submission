const express = require("express");
const path = require("path");
const app = express();

// Set EJS as view engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Home Route
app.get("/", (req, res) => {
  res.render("home", { title: "Home Page", name: "Malhar" });
});

// About Route
app.get("/about", (req, res) => {
  res.render("about", { title: "About Us", college: "D.Y. Patil College of Engineering & Tech" });
});

// Contact Route
app.get("/contact", (req, res) => {
  res.render("contact", { title: "Contact Page", email: "malharshinde122@gmail.com" });
});

// Start server
app.listen(3000, () => {
  console.log("Server started at http://localhost:3000");
});
