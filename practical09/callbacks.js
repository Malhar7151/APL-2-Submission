//import file system module
const fs = require("fs");

//custom callback
function showMessage(name, callback) {
  let msg = "Hello " + name + ", welcome to Node.js callbacks demo!";
  callback(msg);
}

showMessage("Malhar", function (message) {
  console.log("1) " + message);
});

//asynchronous callback
console.log("2) Before setTimeout");

setTimeout(function () {
  console.log("2) Inside setTimeout → This message appears after 2 seconds");
}, 2000);

console.log("2) After setTimeout");

//node-style callback using fs.readFile 
fs.writeFileSync("data.txt", "This text is written to test callback.");

fs.readFile("data.txt", "utf8", function (err, content) {
  if (err) {
    console.log("3) Error while reading file :", err);
  } else {
    console.log("3) File Content →", content);
  }
});

//error-first callback function
function divide(a, b, callback) {
  if (b === 0) {
    callback("Cannot divide by zero", null);
  } else {
    let result = a / b;
    callback(null, result);
  }
}

//calling divide function
divide(10, 2, function (error, res) {
  if (error) console.log("4) Error :", error);
  else console.log("4) Division Result →", res);
});

divide(5, 0, function (error, res) {
  if (error) console.log("4) Error :", error);
  else console.log("4) Division Result →", res);
});
