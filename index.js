
const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

//GET
app.get("/", (req, res) => {
    res.send("Node.js Server is Running");
});

//GET
app.get("/students", (req, res) => {
    res.send("Get all student");
});

//POST
app.post("/students", (req, res) => {
    res.send("Student added");
});

//PUT
app.put("/students", (req, res) => {
    res.send("Student completely updated");
});

//PATCH
app.patch("/students", (req, res) => {
    res.send("Student partially updated");
});

//DELETE
app.delete("/students", (req, res) => {
    res.send("Student deleted");
});

//Start server
app.listen(8800, () => {
    console.log("Server running on port 8800");
});