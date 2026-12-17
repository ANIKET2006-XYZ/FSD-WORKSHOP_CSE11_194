import mongoose from "mongoose"

const connectDB = async () => {
    if (!process.env.MONGODB_URI) {
        throw new Error("MONGODB_URI is not defined in the environment");
    }

    try {
        await mongoose.connect(process.env.MONGODB_URI);

        console.log("MongoDB Atlas connected successfully!");
    } catch (error) {
        console.error("Error connecting to MongoDB Atlas:", error);
        throw error;
    }
};

export default connectDB;


