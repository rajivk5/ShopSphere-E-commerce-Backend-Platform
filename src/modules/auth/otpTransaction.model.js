
const mongoose = require("mongoose");

const otpTransactionSchema = new mongoose.Schema(
    {
        mobileNumber: {
            type: String,
            required: true,
            trim: true
        },

        verificationId: {
            type: String,
            required: true
        },

        expiresAt: {
            type: Date,
            required: true,
            index: {
                expires: 0
            }
        },

        isVerified: {
            type: Boolean,
            default: false
        }
    },
    {
        timestamps: true,
        versionKey: false
    }
);

const OtpTransaction = mongoose.model(
    "OtpTransaction",
    otpTransactionSchema
);

module.exports = OtpTransaction;
