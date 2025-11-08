
import express from "express";
import "dotenv/config";
import cookieParser from "cookie-parser";
import cors from "cors";


import authRoutes from "./routes/auth.route.js"
import userRoutes from "./routes/user.route.js"
import chatRoutes from "./routes/chat.route.js";


import { connectDB } from "./lib/db.js";

console.log("server is running ");

const app = express();
const PORT = process.env.PORT

// Allow the frontend origin to avoid CORS mismatches. Prefer an env var when available.
const CLIENT_URL = process.env.CLIENT_URL || "https://hemanth-6b4e.onrender.com";
app.use(cors({
  origin: CLIENT_URL,
  credentials: true,
}));


app.use(express.json());
app.use(cookieParser());



app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/chat", chatRoutes);


app.listen(PORT, () => {
  
connectDB();
  console.log(`server is running on port ${PORT}`);
  
});