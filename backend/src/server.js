import dotenv from "dotenv";
dotenv.config();
import express from "express";
import connectToDB from "./config/db/connectToDB.js";
import errorMiddleware from "./middlewares/errorMiddleware.js";
import authRoutes from "./routes/authRoutes.js";
import cookieParser from "cookie-parser";

const app = express();
connectToDB(); // Connecting to database

// Adding global middlewares
app.use(express.json());
app.use(cookieParser());
app.use(errorMiddleware);

app.get("/health", (req, res) => {
  res.send({ success: true, message: "Server is Running Perfectly!" });
});

app.use("/api/v1/auth", authRoutes);
const PORT = process.env.PORT || 4400;

app.listen(PORT, () => {
  console.log(`Server Started
Access at: http://localhost:${PORT}/health`);
});
