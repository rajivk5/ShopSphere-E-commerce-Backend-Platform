
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            trim: true,
            maxlength: 100,
            default: null
        },

        mobileNumber: {
            type: String,
            required: [true, "Mobile number is required"],
            unique: true,
            trim: true,
            match: [
                /^\+[1-9]\d{7,14}$/,
                "Please provide a valid international mobile number"
            ]
        },

        isMobileVerified: {
            type: Boolean,
            default: false
        },

        role: {
            type: String,
            enum: ["customer", "admin"],
            default: "customer"
        },

        isActive: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true,
        versionKey: false
    }
);

const User = mongoose.model("User", userSchema);

module.exports = User;
