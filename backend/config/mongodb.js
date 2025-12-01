import mongoose from "mongoose";

const connectDB = async () => {
    try {
        mongoose.connection.on("connected", () => {
            console.log("📌 MongoDB Connected");
        });

        await mongoose.connect(`${process.env.MONGODB_URI}/e-commerce`);
    } catch (err) {
        console.error("❌ Mongo Connection Error:", err);
        process.exit(1);
    }
};

export default connectDB;