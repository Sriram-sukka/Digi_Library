// backend/app.js
import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";
import { errorMiddleware } from "./middleware/errorMiddlewares.js";
import authRouter from "./routes/authRouter.js";
import bookRouter from "./routes/bookRouter.js";
import borrowRouter from "./routes/borrowRouter.js";
import userRouter from "./routes/userRouter.js";
import sequelize, { initDB } from "./database/db.js";
import expressFileUpload from "express-fileupload";
import os from "os";
// Ensure models are registered before DB sync
import "./models/userModel.js";
import "./models/borrowedBookModel.js";
import "./models/bookModel.js";
import fileUpload from "express-fileupload";
import { notifyUsers } from "./services/notifyUsers.js";

dotenv.config({ path: "./config/config.env" });

export const app = express();

// Middlewares
app.use(
  cors({
    origin: [process.env.URL],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  expressFileUpload({
    useTempFiles: true,
    tempFileDir: os.tmpdir(),
  })
);

// Routes
app.use("/api/v1/auth", authRouter);
app.use("/api/v1/book", bookRouter);
app.use("/api/v1/borrow", borrowRouter);
app.use("/api/v1/user", userRouter);

console.log("🟢 Initializing app...");

// Initialize DB
try {
  await initDB(); // instead of manually calling authenticate()
} catch (error) {
  console.error("❌ Database initialization failed:", error);
}

// Start notification service
notifyUsers();

// Error handler
app.use(errorMiddleware);
