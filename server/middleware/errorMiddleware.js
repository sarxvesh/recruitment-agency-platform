// Centralized error handling middleware
const errorHandler = (err, req, res, next) => {
    // Multer file size error
    if (err.code === "LIMIT_FILE_SIZE") {
        return res.status(400).json({ message: "File too large. Maximum size is 5 MB." });
    }

    // Multer other errors
    if (err.name === "MulterError") {
        return res.status(400).json({ message: err.message });
    }

    // Multer file type rejection
    if (typeof err === "string") {
        return res.status(400).json({ message: err });
    }

    // Mongoose validation error
    if (err.name === "ValidationError") {
        const messages = Object.values(err.errors).map((e) => e.message);
        return res.status(400).json({ message: messages.join(", ") });
    }

    // Mongoose duplicate key error
    if (err.code === 11000) {
        return res.status(400).json({ message: "Duplicate entry. This record already exists." });
    }

    // JWT errors
    if (err.name === "JsonWebTokenError") {
        return res.status(401).json({ message: "Invalid token" });
    }
    if (err.name === "TokenExpiredError") {
        return res.status(401).json({ message: "Token expired" });
    }

    // Default server error
    console.error("Unhandled error:", err);
    res.status(err.statusCode || 500).json({
        message: process.env.NODE_ENV === "production"
            ? "Internal server error"
            : err.message || "Internal server error",
    });
};

export default errorHandler;
