const fs = require("fs");

// writing a file
fs.writeFileSync("example.txt", "Hello! This file was created using Node.js File System.");

//read file
const data = fs.readFileSync("example.txt", "utf-8");
console.log("File Content:");
console.log(data);

//append file
fs.appendFileSync("example.txt", "\nThis line was appended later.");
console.log("\nAppended new line.");

//read updated file
const updatedData = fs.readFileSync("example.txt", "utf-8");
console.log("\nUpdated File Content:");
console.log(updatedData);

//rename file
fs.renameSync("example.txt", "myFile.txt");
console.log("\nRenamed to myFile.txt");

