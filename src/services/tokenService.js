const jwt = require("jsonwebtoken");

module.exports = {
    verifyToken(token) {
        try {
            if (!token) {
                const error = new Error("Token is required");
                error.statusCode = 401;
                throw error;
            }

            const decoded = jwt.verify(token, "SECRET_KEY_123");
            return decoded; // return user data

        } catch (err) {
            const error = new Error("Invalid or expired token");
            error.statusCode = 401;
            throw error;
        }
    }
};