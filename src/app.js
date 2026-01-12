const express = require("express");
const cors = require("cors");
const { connectDB, sequelize } = require("./config/db");


const app = express();

app.use(cors());
app.use(express.json());

connectDB();

// Sync DB tables
sequelize.sync().then(() => {
    console.log("Database tables synced");
});

// Routes
app.use("/api/auth", require("./routes/auth.routes"));
app.use("/api/users", require("./routes/user.routes"));



module.exports = app;