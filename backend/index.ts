import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./src/routes/auth";
import protectedRoutes from "./src/routes/protected";
import connectDB from "./src/config/db";


dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());



app.use("/api", protectedRoutes);

app.use("/api/auth", authRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
