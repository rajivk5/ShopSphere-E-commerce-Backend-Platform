
const User = require("./user.model");
const ApiError = require("../../utils/ApiError");

// Find user using mobile number
const findUserByMobileNumber = async (mobileNumber) => {
    const user = await User.findOne({ mobileNumber });

    return user;
};

// Create a new user
const createUser = async (userData) => {
    try {
        const user = await User.create(userData);

        return user;
    } catch (error) {
        // Handle MongoDB duplicate key error
        if (error.code === 11000) {
            throw new ApiError(
                409,
                "An account with this mobile number already exists"
            );
        }

        throw error;
    }
};

module.exports = {
    findUserByMobileNumber,
    createUser
};
