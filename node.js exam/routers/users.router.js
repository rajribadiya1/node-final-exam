const express = require("express");
const router = express.Router();
const userControllers = require("../controllers/user.controller")
const authUser = require("../middleware/authMiddleware")

router.post('/new_registartion', userControllers.new_registration)
router.post('/login_user', userControllers.login_user)

router.post('/changePassword', userControllers.changePassword)
router.get("/dashboard", authUser, userControllers.Dashboard);

router.get("/editBlog/:id", authUser, userControllers.editBlog)

router.get("/deleteBlog/:id", authUser, userControllers.deleteBlog)


module.exports = router;