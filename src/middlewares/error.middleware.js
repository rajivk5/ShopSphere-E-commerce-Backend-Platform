
const errorMiddleware = (err, req, res, next) => {
    if (res.headersSent) {
        return next(err);
    }

    const statusCode =
        Number.isInteger(err.statusCode) &&
        err.statusCode >= 400 &&
        err.statusCode <= 599
            ? err.statusCode
            : 500;

    // Log unexpected errors for debugging
    if (statusCode >= 500) {
        console.error("Internal Server Error:", err);
    }

    const response = {
        success: false,
        message:
            statusCode === 500
                ? "Internal Server Error"
                : err.message,
        statusCode
    };

    res.status(statusCode).json(response);
};

module.exports = errorMiddleware;
