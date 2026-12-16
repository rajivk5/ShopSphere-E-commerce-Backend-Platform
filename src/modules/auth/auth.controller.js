
const messageCentralService = require("../../services/sms/messageCentral.service");
const OtpTransaction = require("./otpTransaction.model");
const ApiError = require("../../utils/ApiError");
const authService = require("./auth.service");
const userService = require("../user/user.service");

const {
    accessCookieOptions,
    refreshCookieOptions
} = require("../../config/cookie");

// ============================================
// TEMPORARY TESTING: Send OTP
// ============================================

const testSendOTP = async (req, res) => {
    const { mobileNumber } = req.body;

    if (!mobileNumber) {
        throw new ApiError(400, "Mobile number is required");
    }

    const result = await messageCentralService.sendOTP(mobileNumber);

    return res.status(200).json({
        success: true,
        message: "OTP sent successfully",
        data: result
    });
};

// ============================================
// TEMPORARY TESTING: Verify OTP
// ============================================

const testVerifyOTP = async (req, res) => {
    const { verificationId, code } = req.body;

    if (!verificationId || !code) {
        throw new ApiError(
            400,
            "Verification ID and OTP are required"
        );
    }

    const result = await messageCentralService.verifyOTP(
        verificationId,
        code
    );

    if (!result.verified) {
        throw new ApiError(400, result.message);
    }

    return res.status(200).json({
        success: true,
        message: "OTP verified successfully",
        data: result
    });
};

// ============================================
// ACTUAL AUTHENTICATION: Send OTP
// ============================================

const sendOTP = async (req, res) => {
    const { mobileNumber } = req.body;

    // Normalize mobile number
    const normalizedMobileNumber = `+91${mobileNumber}`;

    // Send OTP through MessageCentral
    const result = await messageCentralService.sendOTP(mobileNumber);

    // Get expiry duration from MessageCentral
    const timeoutSeconds = Number(result.timeout);

    if (!Number.isFinite(timeoutSeconds) || timeoutSeconds <= 0) {
        throw new ApiError(
            502,
            "Invalid OTP expiration time received from SMS provider"
        );
    }

    // Calculate expiration date
    const expiresAt = new Date(
        Date.now() + timeoutSeconds * 1000
    );

    // Save transaction in MongoDB
    const transaction = await OtpTransaction.create({
        mobileNumber: normalizedMobileNumber,
        verificationId: String(result.verificationId),
        expiresAt
    });

    return res.status(200).json({
        success: true,
        message: "OTP sent successfully",
        data: {
            transactionId: transaction._id,
            mobileNumber: normalizedMobileNumber,
            expiresIn: timeoutSeconds
        }
    });
};

// ============================================
// ACTUAL AUTHENTICATION: Verify OTP
// ============================================

const verifyOTP = async (req, res) => {
    const { transactionId, code } = req.body;

    // 1. Find OTP transaction
    const transaction = await OtpTransaction.findById(transactionId);

    if (!transaction) {
        throw new ApiError(
            404,
            "OTP transaction not found or expired"
        );
    }

    // 2. Check expiration
    if (transaction.expiresAt <= new Date()) {
        throw new ApiError(
            400,
            "OTP has expired. Please request a new OTP"
        );
    }

    // 3. Prevent reuse
    if (transaction.isVerified) {
        throw new ApiError(
            400,
            "OTP has already been verified"
        );
    }

    // 4. Verify OTP through MessageCentral
    const result = await messageCentralService.verifyOTP(
        transaction.verificationId,
        code
    );

    if (!result.verified) {
        throw new ApiError(
            400,
            result.message || "Invalid OTP"
        );
    }

    // 5. Verify returned mobile number
    const verifiedMobileNumber = `+91${result.mobileNumber}`;

    if (verifiedMobileNumber !== transaction.mobileNumber) {
        throw new ApiError(
            400,
            "Verified mobile number does not match"
        );
    }

    // 6. Find existing user
    let user = await userService.findUserByMobileNumber(
        transaction.mobileNumber
    );

    // 7. Check account status
    if (user && !user.isActive) {
        throw new ApiError(403, "Your account is inactive");
    }

    // 8. Create user if not registered
    if (!user) {
        user = await userService.createUser({
            mobileNumber: transaction.mobileNumber,
            isMobileVerified: true
        });
    } else if (!user.isMobileVerified) {
        user.isMobileVerified = true;
        await user.save();
    }

    // 9. Mark OTP transaction as verified
    transaction.isVerified = true;
    await transaction.save();

    // 10. Create login session
    const { accessToken, refreshToken } =
        await authService.createSession(user._id);

    // 11. Set HTTP-only cookies
    res.cookie(
        "accessToken",
        accessToken,
        accessCookieOptions
    );

    res.cookie(
        "refreshToken",
        refreshToken,
        refreshCookieOptions
    );

    // 12. Send response
    return res.status(200).json({
        success: true,
        message: "Login successful",
        data: {
            user: {
                id: user._id,
                mobileNumber: user.mobileNumber,
                name: user.name,
                role: user.role
            }
        }
    });
};




// ============================================
// REFRESH ACCESS TOKEN
// ============================================

const refreshAccessToken = async (req, res) => {
    const currentRefreshToken = req.cookies?.refreshToken;

    if (!currentRefreshToken) {
        throw new ApiError(401, "Refresh token is required");
    }

    // Rotate refresh token and generate new access token
    const { accessToken, refreshToken } =
        await authService.rotateRefreshToken(currentRefreshToken);

    // Replace both cookies
    res.cookie(
        "accessToken",
        accessToken,
        accessCookieOptions
    );

    res.cookie(
        "refreshToken",
        refreshToken,
        refreshCookieOptions
    );

    return res.status(200).json({
        success: true,
        message: "Session refreshed successfully"
    });
};



// ============================================
// LOGOUT
// ============================================

const logout = async (req, res) => {
    const refreshToken = req.cookies?.refreshToken;

    // Revoke the refresh-token session
    await authService.revokeRefreshToken(refreshToken);

    // Clear authentication cookies
    res.clearCookie("accessToken", {
        ...accessCookieOptions,
        maxAge: undefined
    });

    res.clearCookie("refreshToken", {
        ...refreshCookieOptions,
        maxAge: undefined
    });

    return res.status(200).json({
        success: true,
        message: "Logged out successfully"
    });
};
// ============================================
// EXPORT CONTROLLERS
// ============================================

module.exports = {
    testSendOTP,
    testVerifyOTP,
    sendOTP,
    verifyOTP,
    refreshAccessToken,
    logout
};
