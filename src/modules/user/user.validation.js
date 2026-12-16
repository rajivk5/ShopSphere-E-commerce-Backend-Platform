
const Joi = require("joi");

// Reusable mobile number validation
const mobileNumberSchema = Joi.string()
    .pattern(/^\+[1-9]\d{7,14}$/)
    .required()
    .messages({
        "string.empty": "Mobile number is required",
        "string.pattern.base": "Please provide a valid international mobile number",
        "any.required": "Mobile number is required"
    });

// User registration validation
const registerUserSchema = Joi.object({
    name: Joi.string()
        .trim()
        .min(2)
        .max(100)
        .optional()
        .messages({
            "string.min": "Name must contain at least 2 characters",
            "string.max": "Name cannot exceed 100 characters"
        }),

    mobileNumber: mobileNumberSchema
}).unknown(false);




const updateProfileSchema = Joi.object({
    name: Joi.string()
        .trim()
        .min(2)
        .max(100)
        .required()
        .messages({
            "string.empty": "Name cannot be empty",
            "string.min": "Name must contain at least 2 characters",
            "string.max": "Name cannot exceed 100 characters",
            "any.required": "Name is required"
        })
}).unknown(false);

// Export validation schemas
module.exports = {
    registerUserSchema, 
    updateProfileSchema
};
