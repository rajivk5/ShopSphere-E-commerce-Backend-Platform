
const ApiError = require("../../utils/ApiError");

// ============================================
// GET USER PROFILE
// ============================================

const getProfile = async (req, res) => {
    const user = req.user;

    return res.status(200).json({
        success: true,
        message: "Profile retrieved successfully",
        data: {
            user: {
                id: user._id,
                name: user.name,
                mobileNumber: user.mobileNumber,
                isMobileVerified: user.isMobileVerified,
                role: user.role,
                createdAt: user.createdAt
            }
        }
    });
};

// ============================================
// UPDATE USER PROFILE
// ============================================

const updateProfile = async (req, res) => {
    const { name } = req.body;

    if (name === undefined) {
        throw new ApiError(400, "At least one profile field is required");
    }

    const user = req.user;

    user.name = name;

    await user.save();

    return res.status(200).json({
        success: true,
        message: "Profile updated successfully",
        data: {
            user: {
                id: user._id,
                name: user.name,
                mobileNumber: user.mobileNumber,
                isMobileVerified: user.isMobileVerified,
                role: user.role,
                createdAt: user.createdAt
            }
        }
    });
};

module.exports = {
    getProfile,
    updateProfile
};
