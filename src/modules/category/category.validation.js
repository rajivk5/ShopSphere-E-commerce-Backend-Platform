
const Joi = require("joi");

const createCategorySchema = Joi.object({
    name: Joi.string().trim().min(2).max(100).required(),
    description: Joi.string().trim().max(500).allow("").optional(),
    parentCategory: Joi.string().hex().length(24).allow(null).optional(),
    sortOrder: Joi.number().integer().min(0).optional()
}).unknown(false);

const updateCategorySchema = Joi.object({
    name: Joi.string().trim().min(2).max(100).optional(),
    description: Joi.string().trim().max(500).allow("").optional(),
    parentCategory: Joi.string().hex().length(24).allow(null).optional(),
    sortOrder: Joi.number().integer().min(0).optional()
})
    .min(1)
    .unknown(false);


const updateCategoryStatusSchema = Joi.object({
    isActive: Joi.boolean().strict().required()
}).unknown(false);




const categoryQuerySchema = Joi.object({
    page: Joi.number().integer().min(1).default(1),

    limit: Joi.number().integer().min(1).max(100).default(10),

    search: Joi.string().trim().max(100).optional(),

    isActive: Joi.boolean().optional(),

    parentCategory: Joi.string().hex().length(24).optional(),

    sortBy: Joi.string()
        .valid("name", "createdAt", "updatedAt", "sortOrder")
        .default("sortOrder"),

    order: Joi.string()
        .valid("asc", "desc")
        .default("asc")
}).unknown(false);


module.exports = {
    createCategorySchema,
    updateCategorySchema,
    updateCategoryStatusSchema,
    categoryQuerySchema
};
