
const ApiError = require("../utils/ApiError");

const authorizeRoles = (...allowedRoles) => {
    return (req, res, next) => {
        // Authentication middleware must run first
        if (!req.user) {
            return next(
                new ApiError(401, "Authentication required")
            );
        }

        // Check user's role
        if (!allowedRoles.includes(req.user.role)) {
            return next(
                new ApiError(
                    403,
                    "You do not have permission to access this resource"
                )
            );
        }

        next();
    };
};

module.exports = authorizeRoles;
