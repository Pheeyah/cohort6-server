const express = require('express')

const app = express()
app.use(express.json())

const port = 8080
app.get("/", (req, res) => {
    res.send("server is up and running")
});

// Simulated in-memory database
const users = [
    { id: 1, name: 'Alice', email: 'alice@example.com' },
    { id: 2, name: 'Bob', email: 'bob@example.com' }
];

// GET all users
app.get('/users', (req, res) => {
    res.status(200).json(users);
});

// GET a single user by id
app.get('/users/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const user = users.find(el => el.id === id);

    if (!user) {
        return res.status(404).json({ error: 'User not found' });
    }
    res.status(200).json(user);
});

app.post('/new-users', (req, res) => {
    const { name, email } = req.body;

    // validate input
    if (!name || !email) {
        return res.status(400).json({
            error: 'Name and email is required'
        });
    }

    // Create new user object
    const newUser = {
        id: users.length + 1,
        name: name,
        email: email
    };

    users.push(newUser);

    // 201 Created = resource successfully Created
    res.status(201).json(newUser)
})

app.listen(port, () => {
    console.log(`server is listening on port: ${port}`)
})