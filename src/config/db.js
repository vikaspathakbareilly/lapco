const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("fresh_home", "root", "", {
    host: "localhost",
    dialect: "mysql",
});

const connectDB = async() => {
    try {
        await sequelize.authenticate();
        console.log("MySQL Connected: fresh_home");
    } catch (err) {
        console.error("❌ Unable to connect to DB:", err.message);
    }
};

module.exports = { sequelize, connectDB };