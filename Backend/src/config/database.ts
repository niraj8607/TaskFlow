import mongoose from "mongoose";

async function connectDB(): Promise<void> {
    try {
        const mongoUri = process.env.MONOGO_URI;

        if (!mongoUri) {
            throw new Error("MONGO_URI is not defined in environment variables");
        }

        await mongoose.connect(mongoUri);
        console.log(`connection establised successfully with db`);
    } catch (error) {
        console.log(error);
        process.exit(1);
    }
}

export default connectDB; 