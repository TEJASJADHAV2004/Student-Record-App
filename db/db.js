import mongoose from "mongoose";
const connectDB = async(DATABASEURL) => {
    try {
        const dbOption = {
            dbName: 'srm'
        }
        const response  = await mongoose.connect(DATABASEURL,dbOption);
        if (response) {
            console.log("Database Connected Successfully!")
            console.log("Database Name:", response.connection.db.databaseName)
        } else {
            console.log("Database Not Connected")
        }
    } catch (error) {
        console.log("Database Connection Error:", error.message)
        console.log("Please make sure MongoDB is running!")
        console.log("Start MongoDB with: mongod or net start MongoDB (as admin)")
    }
}

export default connectDB