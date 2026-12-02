
const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({

    fullName: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true
    },

    age: {
        type: Number,
        required: true
    },

    class: {
        type: String,
        required: true
    }

});

module.exports = mongoose.model('Student', studentSchema);
