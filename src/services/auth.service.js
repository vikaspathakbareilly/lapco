const User = require("../models/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken"); // ✅ IMPORTANT

class AuthService {
    async signup({ firstName, lastName, mobileNo, email, password }) {
        const existingUser = await User.findOne({ where: { email } });

        if (existingUser) {
            throw new Error("Email already exists");
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            firstName,
            lastName,
            mobileNo,
            email,
            password: hashedPassword,
        });

        return {
            id: user.id,
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
        };
    }





    async login({ username, password }) {
        if (!username || !password) {
            const error = new Error("Username and password are required");
            error.statusCode = 400;
            throw error;
        }

        // Detect if username is email or mobile
        const isEmail = username.includes("@");

        const user = await User.findOne({
            where: isEmail ? { email: username } : { mobileNo: username }
        });

        if (!user) {
            const error = new Error("Invalid username or password");
            error.statusCode = 404; // user not found
            throw error;
        }

        // Compare password
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            const error = new Error("Invalid username or password");
            error.statusCode = 401; // unauthorized
            throw error;
        }


        // Return clean object (controller will wrap it)
        return jwt.sign({
                id: user.id,
                email: user.email,
                mobileNo: user.mobileNo,
                userType: user.userType,
                firstName: user.firstName,
                lastName: user.lastName,
            },
            "SECRET_KEY_123", { expiresIn: "7d" }
        );

    }

}

module.exports = new AuthService();