//importing 'fs' module
const fs = require("fs");

//create and write data into a new file
fs.writeFileSync("info.txt", "This file is created using Node.js file system module.");
console.log("1) File created and data written successfully.");

//read the file
let data = fs.readFileSync("info.txt", "utf8");
console.log("2) File Content ->", data);

//append data into file
fs.appendFileSync("info.txt", "\nAdding one more data to the file.");
console.log("3) New data appended to file.");

//read the append data
let updatedData = fs.readFileSync("info.txt", "utf8");
console.log("4) Updated File Content ->\n" + updatedData);

//rename the file
fs.renameSync("info.txt", "data.txt");
console.log("5) File renamed to data.txt.");