import express from 'express';
import cors from 'cors';
import route from './routes/route.js'
import connectDB from './db/db.js';
const DATABASEURL = process.env.DATABASEURL||'mongodb://127.0.0.1:27017/'
const app = express();
const port = 5000;

// Enable CORS for React frontend
app.use(cors());

//middleware
app.use(express.urlencoded({ extended: true }))
app.use(express.json())

connectDB(DATABASEURL)
app.use('/api', route)


app.listen(port, () => {
    console.log(`Backend API is running : http://localhost:${port}!`)
    });