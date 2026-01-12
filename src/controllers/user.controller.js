const User = require("../models/user.model");
const userService = require("../services/user.services")

module.exports = {
    async userList(req, res) {
        try {
            const users = await userService.getUserList();

            return res.status(200).json({
                success: true,
                statusCode: 200,
                message: "User list fetched successfully",
                data: users
            });

        } catch (err) {
            const status = err.statusCode || 500;

            return res.status(status).json({
                success: false,
                statusCode: status,
                message: err.message
            });
        }
    },

    async updateUser(req, res) {
        try {

            const userId = req.user.id;


            const updatedUser = await userService.updateUser(
                userId,
                req.body
            );

            return res.status(200).json({
                success: true,
                statusCode: 200,
                message: "User updated successfully",
                data: updatedUser
            });

        } catch (err) {
            const status = err.statusCode || 400;

            return res.status(status).json({
                success: false,
                statusCode: status,
                message: err.message
            });
        }

    },
    async getUser(req, res) {
        try {
            const userId = req.user.id;

            const user = await userService.getUserById(userId)
            return res.status(200).json({
                success: true,
                statusCode: 200,
                message: "User list fetched successfully",
                data: user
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