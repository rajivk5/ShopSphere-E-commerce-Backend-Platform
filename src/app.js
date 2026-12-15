
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const cookieParser = require("cookie-parser");
const morgan = require("morgan");
const mongoose = require("mongoose");
const authRoutes = require("./modules/auth/auth.routes");
const notFoundMiddleware = require("./middlewares/notFound.middleware");
const errorMiddleware = require("./middlewares/error.middleware");

const app = express();

// HTTP request logging
if (process.env.NODE_ENV === "development") {
    app.use(morgan("dev"));
}

// Security middleware
app.use(helmet());

// CORS configuration
app.use(
    cors({
        origin: process.env.CLIENT_URL || "http://localhost:5173",
        credentials: true
    })
);

// Request parsers
app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Health check
app.get("/api/v1/health", (req, res) => {
    const databaseConnected =
        mongoose.connection.readyState === 1;

    res.status(databaseConnected ? 200 : 503).json({
        success: databaseConnected,
        message: "ShopSphere API health status",
        data: {
            application: "running",
            database: databaseConnected ? "connected" : "disconnected",
            status: databaseConnected ? "healthy" : "unavailable"
        }
    });
});
app.use("/api/v1/dev", authRoutes);
app.use(notFoundMiddleware);
app.use(errorMiddleware);

module.exports = app;
