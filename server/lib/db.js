import mongoose from "mongoose";

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.DB_LOCATION)
    } catch (error) {
        console.log('Failed to Connect DB', error)
    }
}

export {connectDB}