const authService = require("../services/auth.service");

class AuthController {
    async signup(req, res) {
        try {
            const user = await authService.signup(req.body);
            res.status(201).json({ success: true, user });
        } catch (err) {
            res.status(400).json({ success: false, message: err.message });
        }
    }

    async login(req, res) {
        try {
            const result = await authService.login(req.body);

            return res.status(200).json({
                success: true,
                statusCode: 200,
                message: "Login successful",
                data: result
            });

        } catch (err) {

            const status = err.statusCode || 400;

            return res.status(status).json({
                success: false,
                statusCode: status,
                message: err.message
            });
        }
    }


}

module.exports = new AuthController();