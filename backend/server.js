import express from "express";
import cors from "cors";
import "dotenv/config";
import connectDB from "./config/mongodb.js";
import connectCloudinary from "./config/cloudinary.js";
import userRouter from "./routes/userRoute.js";
import productRouter from "./routes/productRoute.js";
import cartRoute from "./routes/cartRoute.js";
import orderRouter from "./routes/orderRoute.js";

const app = express();
const PORT = process.env.PORT || 4000;


connectDB();
connectCloudinary();

// Middlewares
app.use(express.json());
app.use(cors());

// Setting routes
app.use('/api/user', userRouter);
app.use('/api/product', productRouter);
app.use('/api/cart', cartRoute);
app.use('/api/order', orderRouter);

app.listen(PORT, () =>
    console.log(`🚀 Server Started: http://localhost:${PORT}`)
);