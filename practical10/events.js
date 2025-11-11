//import events module
const events = require("events");

//creating event emitter object
const eventEmitter = new events.EventEmitter();

//creating a event handler
function greeting() {
  console.log("1) Hello! Event has been triggered successfully.");
}

//assigning event handler to an event
eventEmitter.on("welcome", greeting);

//trigger (emit) the event manually
eventEmitter.emit("welcome");

//creating another event with arguments
eventEmitter.on("introduction", function (name, branch) {
  console.log("2) My name is " + name + " and I am from " + branch + ".");
});

//emit again
eventEmitter.emit("introduction", "Malhar", "Computer Science Engineering");

eventEmitter.on("data", function () {
  console.log("3) First listener called for data event.");
});

eventEmitter.on("data", function () {
  console.log("3) Second listener called for data event.");
});

//emit data event
eventEmitter.emit("data");
