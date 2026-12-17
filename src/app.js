
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const cookieParser = require("cookie-parser");
const morgan = require("morgan");
const mongoose = require("mongoose");

const authRoutes = require("./modules/auth/auth.routes");

const notFoundMiddleware = require("./middlewares/notFound.middleware");
const errorMiddleware = require("./middlewares/error.middleware");
const authMiddleware = require("./middlewares/auth.middleware");
const userRoutes = require("./modules/user/user.routes");

const authorizeRoles = require("./middlewares/authorizeRoles.middleware");
const categoryRoutes = require("./modules/category/category.routes");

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


app.get("/api/v1/protected", authMiddleware, (req, res) => {
    res.status(200).json({
        success: true,
        message: "You have accessed a protected route",
        data: {
            user: {
                id: req.user._id,
                mobileNumber: req.user.mobileNumber,
                role: req.user.role
            }
        }
    });
});



app.get(
    "/api/v1/admin/test",
    authMiddleware,
    authorizeRoles("admin"),
    (req, res) => {
        res.status(200).json({
            success: true,
            message: "Admin access granted",
            data: {
                userId: req.user._id,
                role: req.user.role
            }
        });
    }
);


// Actual authentication routes
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/users", userRoutes);

// Temporary development routes
if (process.env.NODE_ENV === "development") {
    app.use("/api/v1/dev", authRoutes);
}


app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/users", userRoutes);
app.use("/api/v1/categories", categoryRoutes);


app.use(notFoundMiddleware);
app.use(errorMiddleware);

module.exports = app;
