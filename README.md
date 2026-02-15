# Student Record Management System - MERN Stack

A full-stack web application for managing student records built with MongoDB, Express.js, React, and Node.js.

## 🚀 Features

- ✅ Create, Read, Update, Delete (CRUD) student records
- ✅ Search functionality across all fields
- ✅ Form validation (client & server-side)
- ✅ Email validation (@gmail.com required)
- ✅ Contact number validation (10 digits)
- ✅ SGPA tracking (0-10 scale)
- ✅ Responsive design with Bootstrap
- ✅ RESTful API architecture
- ✅ Modern React with Hooks

## 📁 Project Structure

```
Student Record App/
├── Backend (Root folder)
│   ├── app.js                    # Express server & API setup
│   ├── controllers/
│   │   └── home.js              # API controllers
│   ├── models/
│   │   └── StudentSchema.js     # MongoDB schema
│   ├── routes/
│   │   └── route.js             # API routes
│   ├── db/
│   │   └── db.js                # Database connection
│   └── package.json             # Backend dependencies
│
└── client/                       # React Frontend
    ├── src/
    │   ├── App.jsx              # Main app component
    │   ├── main.jsx             # Entry point
    │   ├── components/
    │   │   └── Navbar.jsx       # Navigation component
    │   └── pages/
    │       ├── Home.jsx         # List all students
    │       ├── AddStudent.jsx   # Add new student
    │       └── EditStudent.jsx  # Edit student
    ├── index.html
    ├── vite.config.js
    └── package.json             # Frontend dependencies
```

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **CORS** - Cross-origin resource sharing

### Frontend
- **React** - UI library
- **Vite** - Build tool
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Bootstrap 5** - CSS framework
- **Bootstrap Icons** - Icon library

## 📋 Prerequisites

- Node.js (v20.15.1 or higher)
- MongoDB (running locally or remote)
- npm or yarn

## 🚀 Installation & Setup

### 1. Clone the repository
```bash
git clone <repository-url>
cd "Student Record App"
```

### 2. Install Backend Dependencies
```bash
npm install
```

### 3. Install Frontend Dependencies
```bash
cd client
npm install
cd ..
```

### 4. Start MongoDB
Make sure MongoDB is running on `mongodb://127.0.0.1:27017/`

### 5. Start the Backend Server
```bash
npm start
# or for development with auto-reload
npm run dev
```
Backend will run on: **http://localhost:5000**

### 6. Start the Frontend Development Server
```bash
cd client
npm run dev
```
Frontend will run on: **http://localhost:3000**

## 🌐 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/students` | Get all students |
| GET | `/api/students/search?query=<term>` | Search students |
| GET | `/api/students/:id` | Get single student |
| POST | `/api/students` | Create new student |
| PUT | `/api/students/:id` | Update student |
| DELETE | `/api/students/:id` | Delete student |

## 📝 Student Schema

```javascript
{
  name: String (required),
  email: String (required, unique, must end with @gmail.com),
  city: String (required),
  contact: String (required, 10 digits),
  sgpa: Number (required, 0-10)
}
```

## 🎨 Features in Detail

### Validation Rules
- **Email**: Must be a valid Gmail address (ends with @gmail.com)
- **Contact**: Exactly 10 digits, numbers only
- **SGPA**: Between 0 and 10
- **Duplicate Prevention**: Email must be unique

### User Interface
- Clean, modern design with gradient background
- Responsive tables for mobile and desktop
- Real-time search functionality
- Confirmation dialogs for delete operations
- Success/error message notifications
- Loading states for async operations

## 🔧 Configuration

### Backend Port
Default: `5000` (configured in `app.js`)

### Frontend Port
Default: `3000` (configured in `client/vite.config.js`)

### Database
Default: `mongodb://127.0.0.1:27017/` with database name `srm`

## 📦 Build for Production

### Build Frontend
```bash
cd client
npm run build
```

The build files will be in `client/dist/`

## 🤝 Contributing

Feel free to fork this project and submit pull requests!

## 📄 License

ISC

## 👨‍💻 Author

Your Name

---

**Note**: This is a MERN stack application with separate frontend and backend servers for development. For production, you can serve the React build from the Express server.
