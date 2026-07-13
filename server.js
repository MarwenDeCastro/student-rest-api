const express = require('express');
const app = express();
const PORT = 3000;

// This allows our server to read JSON bodies sent by Postman
app.use(express.json());

// Our temporary array acting as a database
let students = [
    { id: 1, name: "Alice Smith", course: "Computer Science" },
    { id: 2, name: "Bob Jones", course: "Information Technology" }
];

// --- ENDPOINTS ---

// GET / 
app.get('/', (req, res) => {
    res.send("Welcome to the Student REST API!");
});

// GET /api/students
app.get('/api/students', (req, res) => {
    res.json(students);
});

// POST /api/students
app.post('/api/students', (req, res) => {
    const { name, course } = req.body;

    if (!name || !course) {
        return res.status(400).json({ error: "Name and course are required." });
    }

    const newStudent = {
        id: students.length + 1,
        name: name,
        course: course
    };

    students.push(newStudent);
    res.status(201).json(newStudent);
});

// Start listening for requests
app.listen(PORT, () => {
    console.log(`Server is running successfully on http://localhost:${PORT}`);
});