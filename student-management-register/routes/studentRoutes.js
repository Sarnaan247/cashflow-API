const express = require('express');

const router = express.Router();

const protect = require('../middleware/authMiddleware');

const {
    getStudents,
    createStudent,
    updateStudent,
    deleteStudent
} = require('../controllers/studentController');

// GET ALL STUDENTS
router.get('/', protect, getStudents);

// CREATE A STUDENT
router.post('/', protect, createStudent);

// UPDATE A STUDENT
router.put('/:id', protect, updateStudent);

// DELETE A STUDENT
router.delete('/:id', protect, deleteStudent);

module.exports = router;