
const express = require("express");

const userController = require("./user.controller");
const userValidation = require("./user.validation");

const authMiddleware = require("../../middlewares/auth.middleware");
const validate = require("../../middlewares/validate.middleware");

const router = express.Router();

// Get logged-in user's profile
router.get(
    "/profile",
    authMiddleware,
    userController.getProfile
);

// Update logged-in user's profile
router.patch(
    "/profile",
    authMiddleware,
    validate(userValidation.updateProfileSchema),
    userController.updateProfile
);

module.exports = router;
