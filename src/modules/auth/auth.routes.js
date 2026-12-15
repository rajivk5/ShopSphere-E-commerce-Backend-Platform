const express = require("express");
const authController = require("./auth.controller");

const router = express.Router();

router.post("/test-send-otp", authController.testSendOTP);
router.post("/test-verify-otp", authController.testVerifyOTP);

module.exports = router;