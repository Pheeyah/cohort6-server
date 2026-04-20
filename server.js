// step 1: Import the express module
const express = require('express');

// step 2: Create an Express application instance
const app = express();

const studentInfo = [
    {name: "Alice", age: 20, grade: "A"},
    {name: "Bob", age: 21, grade: "C"},
    {name: "Charlie", age: 22, grade: "C"}
];

app.get("/all-data", (req, res) => {
res.json(studentInfo[0])
});

// step 3: Define a route handler for GET requests to /
app.get('/', function(req, res) {
    res.send('Hello, World! Welcome to Express.js!');
});

app.get('/about', (req,res) => {
    res.send("this is about page")
});

app.get('/contact', (req,res) => {
    res.send("this is contact page")
});

// Step 4: Start listening on port 3000
app.listen(3000, function() {
    console.log('Server is up and running');  
});