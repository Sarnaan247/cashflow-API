const Student = require('../models/student');

// GET ALL STUDENTS
const getStudents = async (req, res) => {
    try {
        const students = await Student.find();

        res.status(200).json({
            message: 'Students retrieved successfully',
            students: students
        });

    } catch (error) {
        res.status(500).json({
            message: 'Error retrieving students',
            error: error.message
        });
    }
};

// CREATE A STUDENT
const createStudent = async (req, res) => {
    try {
        const { fullName, email, age, class: studentClass } = req.body;

        const student = await Student.create({
            fullName,
            email,
            age,
            class: studentClass
        });

        res.status(201).json({
            message: 'Student created successfully',
            student: student
        });

    } catch (error) {
        res.status(400).json({
            message: 'Error creating student',
            error: error.message
        });
    }
};

// UPDATE A STUDENT
const updateStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!student) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.status(200).json({
            message: 'Student updated successfully',
            student: student
        });

    } catch (error) {
        res.status(400).json({
            message: 'Error updating student',
            error: error.message
        });
    }
};

// DELETE A STUDENT
const deleteStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.status(200).json({
            message: 'Student deleted successfully'
        });

    } catch (error) {
        res.status(400).json({
            message: 'Error deleting student',
            error: error.message
        });
    }
};

module.exports = {
    getStudents,
    createStudent,
    updateStudent,
    deleteStudent
};