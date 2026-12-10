const express = require('express');

const app = express();

// Middle  ware
app.use(express.json());

// Temporary student data
let students  = [
    { id: 1, name: "Amit", course: "CSE"},
    { id: 2, name: "Ram", course: "AIML"},
    { id: 3, name: "Priya", course: "DS"},
];

// 1. GET - Fetch all data 
app.get('/students', (req, res) => {
    res.json(students);
});

// 2. POST - Add a new student
app.post('/students', (req, res) => {
    const newStudent= {
        id: students.length + 1,
        name: req.body.name,
        course: req.body.course
    };
    students.push(newStudent);
    res.status(201).json({
        message: "Students added successfully",
        student: newStudent
    });
});

// PUT - Update student details
app.put('/students/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const student = students.find(s => s.id === id);

    if(!student){
        return res.request(404).json({
            message: "Student Not Found"
        });
    }

    student.name = req.body.name;
    student.course = req.body.course;

    req.json({
        message: "Student Updated",
        student: student
    })
})

// DELETE- Delete a student
app.delete('/students/id:', (req, res) =>{
    const id = parseInt(req.params.id)

    students = students.filters(s=> s.id !== id)
    res.json({
        message: "Student deleted successfully",
        students: students
    })
})


// Start server
app.listen(3000, () =>{
    console.log("Server is running on port 3000")
});