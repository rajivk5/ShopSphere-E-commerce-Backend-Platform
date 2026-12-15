
require("dotenv").config();

const app = require("./app");
const connectDB = require("./config/database");

const PORT = process.env.PORT || 3000;

let server;

const startServer = async () => {
    try {
        // Connect to MongoDB first
        await connectDB();

        // Start Express server
        server = app.listen(PORT, () => {
            console.log(
                `ShopSphere server running on port http://localhost:${PORT}`
            );
        });
    } catch (error) {
        console.error("Application startup failed:", error.message);
        process.exitCode = 1;
    }
};

const shutdown = async (signal) => {
    console.log(`${signal} received. Shutting down...`);

    if (server) {
        server.close(async () => {
            try {
                await require("mongoose").disconnect();
                console.log("MongoDB disconnected");
                process.exit(0);
            } catch (error) {
                console.error("Shutdown failed:", error.message);
                process.exit(1);
            }
        });
    } else {
        process.exit(0);
    }
};

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

startServer();
