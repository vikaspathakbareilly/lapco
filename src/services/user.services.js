const User = require("../models/user.model")
class UserServices {
    async getUserList() {

        try {
            const users = await User.findAll({
                attributes: [
                    "id",
                    "firstName",
                    "lastName",
                    "email",
                    "mobileNo",
                    "userType",
                    "createdAt"
                ]
            });
            console.log("usersusersusersusers", users)
            return users
        } catch (err) {
            const error = new error("Failed to fetch user list")
            error.statusCode(500)
            throw error

        }
    }
    async updateUser(userId, updateData) {

        const user = await User.findByPk(userId)
        if (!user) {


            const error = new Error("user not found")
            error.statusCode = 404;
            throw error
        }
        const allowedFields = [
            "firstName",
            "lastName",
            "userType",
            "email",
            "mobileNo"
        ];

        allowedFields.forEach(field => {
            if (updateData[field] !== undefined) {
                user[field] = updateData[field];
            }
        });

        await user.save();

        return {
            id: user.id,
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            mobileNo: user.mobileNo,
            userType: user.userType
        };





    }

    async getUserById(userID) {

        const user = await User.findByPk(userID)

        return {
            attributes: {
                "id": user.id,
                "firstName": user.firstName,
                "lastName": user.lastName,
                "email": user.email,
                "mobileNo": user.mobileNo,
                "userType": user.userType,
                "createdAt": user.createdAt
            }
        }
    }

}


module.exports = new UserServices();