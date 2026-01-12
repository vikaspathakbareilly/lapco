const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const User = sequelize.define(
    "User", {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        firstName: { type: DataTypes.STRING, allowNull: false },
        lastName: { type: DataTypes.STRING, allowNull: false },
        mobileNo: {
            type: DataTypes.STRING(15),
            allowNull: false,
            unique: true
        },
        userType: {
            type: DataTypes.ENUM("admin", "customer", "seller"),
            allowNull: false,
            defaultValue: "customer"
        },
        email: { type: DataTypes.STRING, allowNull: false, unique: true },
        password: { type: DataTypes.STRING, allowNull: false },
    }, { timestamps: true }
);

module.exports = User;