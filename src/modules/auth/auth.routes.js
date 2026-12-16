
const express = require("express");

const authController = require("./auth.controller");
const authValidation = require("./auth.validation");
const validate = require("../../middlewares/validate.middleware");

const router = express.Router();

// Actual authentication routes
router.post(
    "/send-otp",
    validate(authValidation.sendOtpSchema),
    authController.sendOTP
);

router.post(
    "/verify-otp",
    validate(authValidation.verifyOtpSchema),
    authController.verifyOTP
);

// Refresh session
router.post(
    "/refresh-token",
    authController.refreshAccessToken
);

// Logout
router.post(
    "/logout",
    authController.logout
);

// Temporary testing routes
router.post("/test-send-otp", authController.testSendOTP);
router.post("/test-verify-otp", authController.testVerifyOTP);

module.exports = router;
