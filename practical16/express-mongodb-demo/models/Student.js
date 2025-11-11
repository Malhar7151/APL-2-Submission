const mongoose = require("mongoose");

// Define Schema
const studentSchema = new mongoose.Schema({
  name: String,
  rollno: Number,
  branch: String,
  email: String
});

// Export Model
module.exports = mongoose.model("Student", studentSchema);
