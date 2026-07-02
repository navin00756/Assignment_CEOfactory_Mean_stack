import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import compression from "compression";

import connectDB from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import opportunityRoutes from "./routes/opportunityRoutes.js";

import errorMiddleware from "./middleware/errorMiddleware.js";

dotenv.config();

connectDB();

const app = express();

// Middlewares

app.use(cors());

app.use(helmet());

app.use(compression());

app.use(morgan("dev"));

app.use(express.json());

app.use(express.urlencoded({
    extended: true
}));

// Home Route

app.get("/", (req, res) => {

    res.status(200).json({
        success: true,
        message: "CRM Opportunity Tracker API Running"
    });

});

// Routes

app.use("/api/auth", authRoutes);

app.use("/api/opportunities", opportunityRoutes);

// Error Middleware

app.use(errorMiddleware);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {

    console.log(`
====================================
 CRM Opportunity Tracker API
 Server Running On Port ${PORT}
====================================
`);

});