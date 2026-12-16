
const crypto = require("crypto");

const RefreshToken = require("./refreshToken.model");
const User = require("../user/user.model");

const ApiError = require("../../utils/ApiError");

const {
    generateAccessToken,
    generateRefreshToken,
    verifyRefreshToken
} = require("../../config/jwt");

// Hash refresh token using SHA-256
const hashToken = (token) => {
    return crypto
        .createHash("sha256")
        .update(token)
        .digest("hex");
};

// Get expiration date from JWT payload
const getTokenExpiry = (token) => {
    const decoded = require("jsonwebtoken").decode(token);

    if (!decoded || !decoded.exp) {
        throw new ApiError(500, "Invalid refresh token configuration");
    }

    return new Date(decoded.exp * 1000);
};

// Create a new login session
const createSession = async (userId) => {
    const accessToken = generateAccessToken(userId);
    const refreshToken = generateRefreshToken(userId);

    const tokenHash = hashToken(refreshToken);
    const familyId = crypto.randomUUID();

    await RefreshToken.create({
        userId,
        tokenHash,
        familyId,
        expiresAt: getTokenExpiry(refreshToken)
    });

    return {
        accessToken,
        refreshToken
    };
};

// Rotate an existing refresh token
const rotateRefreshToken = async (currentRefreshToken) => {
    let decoded;

    try {
        decoded = verifyRefreshToken(currentRefreshToken);
    } catch (error) {
        throw new ApiError(401, "Invalid or expired refresh token");
    }

    const currentTokenHash = hashToken(currentRefreshToken);

    const storedToken = await RefreshToken.findOne({
        tokenHash: currentTokenHash
    });

    if (!storedToken) {
        throw new ApiError(401, "Refresh token session not found");
    }

    // Detect reuse of an already revoked token
    if (storedToken.revokedAt) {
        await RefreshToken.updateMany(
            {
                familyId: storedToken.familyId,
                revokedAt: null
            },
            {
                $set: {
                    revokedAt: new Date()
                }
            }
        );

        throw new ApiError(
            401,
            "Refresh token reuse detected. Please log in again"
        );
    }

    // Check session expiration
    if (storedToken.expiresAt <= new Date()) {
        throw new ApiError(401, "Refresh token session has expired");
    }

    // Check whether the account still exists and is active
    const user = await User.findById(decoded.sub);

    if (!user || !user.isActive) {
        throw new ApiError(401, "User account is unavailable");
    }

    // Generate replacement tokens
    const accessToken = generateAccessToken(user._id);
    const refreshToken = generateRefreshToken(user._id);

    const newTokenHash = hashToken(refreshToken);

    // Atomically revoke the old token
    const revokedToken = await RefreshToken.findOneAndUpdate(
        {
            _id: storedToken._id,
            revokedAt: null
        },
        {
            $set: {
                revokedAt: new Date(),
                replacedByTokenHash: newTokenHash
            }
        },
        {
            new: true
        }
    );

    if (!revokedToken) {
        // Another request may have rotated this token already
        await RefreshToken.updateMany(
            {
                familyId: storedToken.familyId,
                revokedAt: null
            },
            {
                $set: {
                    revokedAt: new Date()
                }
            }
        );

        throw new ApiError(
            401,
            "Refresh token reuse detected. Please log in again"
        );
    }

    // Save the replacement token in the same session family
    await RefreshToken.create({
        userId: user._id,
        tokenHash: newTokenHash,
        familyId: storedToken.familyId,
        expiresAt: getTokenExpiry(refreshToken)
    });

    return {
        accessToken,
        refreshToken
    };
};

// Revoke a refresh token during logout
const revokeRefreshToken = async (refreshToken) => {
    if (!refreshToken) {
        return;
    }

    const tokenHash = hashToken(refreshToken);

    await RefreshToken.updateOne(
        {
            tokenHash,
            revokedAt: null
        },
        {
            $set: {
                revokedAt: new Date()
            }
        }
    );
};

module.exports = {
    createSession,
    rotateRefreshToken,
    revokeRefreshToken
};
