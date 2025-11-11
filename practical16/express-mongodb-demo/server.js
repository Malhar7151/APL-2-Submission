const express = require("express");
const mongoose = require("mongoose");
const Student = require("./models/Student");

const app = express();
app.use(express.json());

// Replace with your own MongoDB connection string
mongoose
  .connect("mongodb://localhost:27017/collegeDB")
  .then(() => console.log("✅ MongoDB Connected Successfully"))
  .catch((err) => console.log(err));

// POST - Add Student
app.post("/add", async (req, res) => {
  const { name, rollno, branch, email } = req.body;
  const student = new Student({ name, rollno, branch, email });
  await student.save();
  res.send("Student record added successfully!");
});

// GET - View Students
app.get("/students", async (req, res) => {
  const students = await Student.find();
  res.json(students);
});

// Start Server
app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
