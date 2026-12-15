
class ApiError extends Error {
    constructor(statusCode, message, isOperational = true) {
        super(message);

        this.statusCode = statusCode;
        this.isOperational = isOperational;
        this.name = "ApiError";

        Error.captureStackTrace(this, this.constructor);
    }
}

module.exports = ApiError;
