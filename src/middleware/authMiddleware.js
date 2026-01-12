const tokenService = require("../services/tokenService");

module.exports = {
    authenticate(req, res, next) {
        try {
            const authHeader = req.headers.authorization;

            if (!authHeader || !authHeader.startsWith("Bearer ")) {
                return res.status(401).json({
                    success: false,
                    statusCode: 401,
                    message: "Authorization token missing"
                });
            }

            const token = authHeader.split(" ")[1];

            const decoded = tokenService.verifyToken(token);

            req.user = decoded; // save user info for next handlers

            next();

        } catch (err) {
            const status = err.statusCode || 401;
            return res.status(status).json({
                success: false,
                statusCode: status,
                message: err.message
            });
        }
    }
};