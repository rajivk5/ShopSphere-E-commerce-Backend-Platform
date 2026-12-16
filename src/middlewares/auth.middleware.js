
const User = require("../modules/user/user.model");
const ApiError = require("../utils/ApiError");

const { verifyAccessToken } = require("../config/jwt");

const authMiddleware = async (req, res, next) => {
    // 1. Read access token from cookie
    const accessToken = req.cookies?.accessToken;

    if (!accessToken) {
        return next(
            new ApiError(401, "Authentication required. Please log in.")
        );
    }

    // 2. Verify JWT
    let decoded;

    try {
        decoded = verifyAccessToken(accessToken);
    } catch (error) {
        return next(
            new ApiError(401, "Invalid or expired access token")
        );
    }

    // 3. Find user in database
    const user = await User.findById(decoded.sub);

    if (!user) {
        return next(
            new ApiError(401, "User account not found")
        );
    }

    // 4. Check account status
    if (!user.isActive) {
        return next(
            new ApiError(403, "Your account is inactive")
        );
    }

    if (!user.isMobileVerified) {
        return next(
            new ApiError(403, "Mobile number is not verified")
        );
    }

    // 5. Attach authenticated user to request
    req.user = user;

    // 6. Continue to the next middleware/controller
    next();
};

module.exports = authMiddleware;
