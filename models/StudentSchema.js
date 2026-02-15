import mongoose from "mongoose";

const StudentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    city: {
        type: String,
        required: true
    },
    contact: {
        type: String,
        required: true
    },
    sgpa: {
        type: Number,
        required: true,
        min: 0,
        max: 10
    }
});

const Student = mongoose.model('student', StudentSchema);
export default Student;