const express = require("express");
const router = express.Router();

const userController = require("../controllers/user.controller")
const authMiddleware = require("../middleware/authMiddleware");

router.get("/list", authMiddleware.authenticate, userController.userList);

router.put("/update", authMiddleware.authenticate, userController.updateUser);
router.get("/userByID", authMiddleware.authenticate, userController.getUser);





module.exports = router;