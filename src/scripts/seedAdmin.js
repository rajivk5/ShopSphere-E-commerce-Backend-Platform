
require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("../config/database");
const User = require("../modules/user/user.model");

const seedAdmin = async () => {
    try {
        if (!process.env.ADMIN_MOBILE_NUMBER) {
            throw new Error("ADMIN_MOBILE_NUMBER is not configured");
        }

        await connectDB();

        const mobileNumber = process.env.ADMIN_MOBILE_NUMBER;

        let admin = await User.findOne({ mobileNumber });

        if (admin) {
            admin.role = "admin";
            admin.isMobileVerified = true;
            admin.isActive = true;

            await admin.save();

            console.log("Existing user promoted to admin");
        } else {
            admin = await User.create({
                mobileNumber,
                role: "admin",
                isMobileVerified: true,
                isActive: true
            });

            console.log("Admin account created successfully");
        }

        console.log("Admin mobile number:", admin.mobileNumber);
    } catch (error) {
        console.error("Admin seeding failed:", error.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
};

seedAdmin();
