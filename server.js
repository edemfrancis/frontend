// express framework
const express = require("express");
const app = express();
const path = require("path");
// import controller
const lesson1Controller = require("./controller/lesson");

// static files middleware
app.use(express.static(path.join(__dirname)));

// Routes
app.use("/", require("./routes/"));

app.listen(5500, () => {
	console.log("Server is running on http://localhost:5500");
});
