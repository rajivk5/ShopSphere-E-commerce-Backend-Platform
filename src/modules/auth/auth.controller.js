
const messageCentralService = require("../../services/sms/messageCentral.service");

// Test: Send OTP
const testSendOTP = async (req, res) => {
    const { mobileNumber } = req.body;

    if (!mobileNumber) {
        return res.status(400).json({
            success: false,
            message: "Mobile number is required"
        });
    }

    const result = await messageCentralService.sendOTP(mobileNumber);

    return res.status(200).json({
        success: true,
        message: "OTP sent successfully",
        data: result
    });
};

// Test: Verify OTP
const testVerifyOTP = async (req, res) => {
    const { verificationId, code } = req.body;

    if (!verificationId || !code) {
        return res.status(400).json({
            success: false,
            message: "Verification ID and OTP are required"
        });
    }

    const result = await messageCentralService.verifyOTP(
        verificationId,
        code
    );

    if (!result.verified) {
        return res.status(400).json({
            success: false,
            message: result.message
        });
    }

    return res.status(200).json({
        success: true,
        message: "OTP verified successfully",
        data: result
    });
};

module.exports = {
    testSendOTP,
    testVerifyOTP
};
