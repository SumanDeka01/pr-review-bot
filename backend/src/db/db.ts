import mongoose from "mongoose";

const connectDB = async () : Promise<void> => {
    try {
        const mongoURI = process.env.MONGODB_URI;

        if(!mongoURI){
            throw new Error("MongoDB URI not found");
        }

        await mongoose.connect(mongoURI);

        console.log("MongoDB connected Successfully")
    } catch (error) {
        console.log("MongoDB Connection failed", error);
        throw error;
    }
}

export default connectDB;