
const Joi = require("joi");

const sendOtpSchema = Joi.object({
    mobileNumber: Joi.string()
        .pattern(/^[6-9]\d{9}$/)
        .required()
        .messages({
            "string.empty": "Mobile number is required",
            "string.pattern.base": "Please provide a valid 10-digit Indian mobile number",
            "any.required": "Mobile number is required"
        })
}).unknown(false);

const verifyOtpSchema = Joi.object({
    transactionId: Joi.string()
        .hex()
        .length(24)
        .required()
        .messages({
            "string.empty": "Transaction ID is required",
            "string.length": "Invalid transaction ID",
            "string.hex": "Invalid transaction ID",
            "any.required": "Transaction ID is required"
        }),

    code: Joi.string()
        .pattern(/^\d{6}$/)
        .required()
        .messages({
            "string.empty": "OTP is required",
            "string.pattern.base": "OTP must contain exactly 6 digits",
            "any.required": "OTP is required"
        })
}).unknown(false);

module.exports = {
    sendOtpSchema,
    verifyOtpSchema
};
