
const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema({
    employeeId: {
        type: String,
        required: [true, 'Employee ID is required'],
        unique: true,
        trim: true
    },

    fullName: {
        type: String,
        required: [true, 'Full Name is required'],
        trim: true
    },

    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        lowercase: true,
        trim: true,
        match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email']
    },

    phone: {
        type: String,
        required: [true, 'Phone is required']
    },

    department: {
        type: String,
        required: [true, 'Department is required'],
        trim: true
    },

    designation: {
        type: String,
        required: [true, 'Designation is required'],
        trim: true
    },

    salary: {
        type: Number,
        required: [true, 'Salary is required'],
        min: [0, 'Salary cannot be negative']
    },

    joiningDate: {
        type: Date,
        required: [true, 'Joining Date is required']
    },

    status: {
        type: String,
        enum: ['Active', 'Inactive'],
        default: 'Active'
    },

    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Employee', employeeSchema);
