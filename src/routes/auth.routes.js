const express = require("express");
const router = express.Router();
const authController = require("../controllers/auth.controller");
// const authMiddleware =require("../middleware/authMiddleware")
const userController = require("../controllers/user.controller")
router.post("/signup", authController.signup);

router.post("/login", authController.login);
// router.get("/list", userController.userList);





module.exports = router;