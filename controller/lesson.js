const controller1 = {};
const path = require("path");

controller1.francis = (req, res) => {
	res.sendFile(path.join(__dirname, "..", "index.html"));
};

controller1.getLesson1 = (req, res) => {
	res.send("Hello from Lesson 1 Controller!");
};

module.exports = controller1;
