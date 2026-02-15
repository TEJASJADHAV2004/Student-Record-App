import Student from "../models/StudentSchema.js"

// Get all students
const home = async (req, res) => {
    try {
        const records = await Student.find({});
        res.json({ success: true, data: records });
    } catch (error) {
        console.log(error.message);
        res.status(500).json({ success: false, message: error.message });
    }
};

// Search students
const search_student = async (req, res) => {
    try {
        const query = req.query.query;
        if (!query) {
            return res.json({ success: true, data: [] });
        }
        
        const records = await Student.find({
            $or: [
                { name: { $regex: query, $options: 'i' } },
                { email: { $regex: query, $options: 'i' } },
                { city: { $regex: query, $options: 'i' } },
                { contact: { $regex: query, $options: 'i' } }
            ]
        });
        
        res.json({ success: true, data: records });
    } catch (error) {
        console.log(error.message);
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get single student
const get_student = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);
        if (!student) {
            return res.status(404).json({ success: false, message: 'Student not found' });
        }
        res.json({ success: true, data: student });
    } catch (error) {
        console.log(error.message);
        res.status(500).json({ success: false, message: error.message });
    }
};

// Create student
const save_student = async (req, res) => {
    try {
        const { name, email, city, contact, sgpa } = req.body;
        
        // Server-side validation
        if (!email.endsWith('@gmail.com')) {
            return res.status(400).json({ success: false, message: 'Email must end with @gmail.com' });
        }
        
        if (!/^\d{10}$/.test(contact)) {
            return res.status(400).json({ success: false, message: 'Contact number must be exactly 10 digits' });
        }
        
        if (sgpa < 0 || sgpa > 10) {
            return res.status(400).json({ success: false, message: 'SGPA must be between 0 and 10' });
        }
        
        // Check if email already exists
        const existingStudent = await Student.findOne({ email });
        if (existingStudent) {
            return res.status(400).json({ success: false, message: 'A student with this email already exists!' });
        }
        
        const student = new Student({ name, email, city, contact, sgpa });
        await student.save();
        console.log("Data Saved!");
        res.status(201).json({ success: true, data: student, message: 'Student created successfully' });
    } catch (error) {
        console.log(error.message);
        if (error.code === 11000) {
            res.status(400).json({ success: false, message: 'A student with this email already exists!' });
        } else {
            res.status(500).json({ success: false, message: 'Error saving student record!' });
        }
    }
};

// Update student
const update_student = async (req, res) => {
    try {
        const { name, email, city, contact, sgpa } = req.body;
        
        // Server-side validation
        if (!email.endsWith('@gmail.com')) {
            return res.status(400).json({ success: false, message: 'Email must end with @gmail.com' });
        }
        
        if (!/^\d{10}$/.test(contact)) {
            return res.status(400).json({ success: false, message: 'Contact number must be exactly 10 digits' });
        }
        
        if (sgpa < 0 || sgpa > 10) {
            return res.status(400).json({ success: false, message: 'SGPA must be between 0 and 10' });
        }
        
        // Check if email exists for another student
        const existingStudent = await Student.findOne({ 
            email, 
            _id: { $ne: req.params.id } 
        });
        
        if (existingStudent) {
            return res.status(400).json({ success: false, message: 'A student with this email already exists!' });
        }
        
        const student = await Student.findByIdAndUpdate(
            req.params.id, 
            { name, email, city, contact, sgpa },
            { new: true }
        );
        
        if (!student) {
            return res.status(404).json({ success: false, message: 'Student not found' });
        }
        
        console.log("Data Updated!");
        res.json({ success: true, data: student, message: 'Student updated successfully' });
    } catch (error) {
        console.log(error.message);
        res.status(500).json({ success: false, message: error.message });
    }
};

// Delete student
const delete_student = async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);
        if (!student) {
            return res.status(404).json({ success: false, message: 'Student not found' });
        }
        console.log("Data Deleted!");
        res.json({ success: true, message: 'Student deleted successfully' });
    } catch (error) {
        console.log(error.message);
        res.status(500).json({ success: false, message: error.message });
    }
};

export { home, get_student, save_student, update_student, delete_student, search_student };
