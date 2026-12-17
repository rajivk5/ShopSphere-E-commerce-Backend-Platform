
const express = require("express");

const categoryController = require("./category.controller");
const categoryValidation = require("./category.validation");

const authMiddleware = require("../../middlewares/auth.middleware");
const authorizeRoles = require("../../middlewares/authorizeRoles.middleware");
const validate = require("../../middlewares/validate.middleware");
const validateQuery = require("../../middlewares/validateQuery.middleware");

const router = express.Router();

// Create category - Admin only
router.post(
    "/",
    authMiddleware,
    authorizeRoles("admin"),
    validate(categoryValidation.createCategorySchema),
    categoryController.createCategory
);

// Get all categories - Public
router.get(
    "/",
    validateQuery(categoryValidation.categoryQuerySchema),
    categoryController.getAllCategories
);

// Get category by ID - Public
router.get(
    "/:id",
    categoryController.getCategoryById
);


router.patch(
    "/:id",
    authMiddleware,
    authorizeRoles("admin"),
    validate(categoryValidation.updateCategorySchema),
    categoryController.updateCategory
);


router.delete(
    "/:id",
    authMiddleware,
    authorizeRoles("admin"),
    categoryController.deleteCategory
);



router.patch(
    "/:id/status",
    authMiddleware,
    authorizeRoles("admin"),
    validate(categoryValidation.updateCategoryStatusSchema),
    categoryController.updateCategoryStatus
);

module.exports = router;
