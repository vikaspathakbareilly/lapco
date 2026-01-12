const { DataTypes } = require("sequelize")
const { sequelize } = require("../config/db")
const Category = sequelize.define(
    "Category" = {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        cateName: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true
        },
        cateImg: { type: DataTypes.STRING, allowNull: false },

    }

)