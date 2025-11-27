const express = require("express");
const router = express.Router();
const blog_model = require("../model/blogs_model")
const blogs_controller = require("../controllers/blog_store_controller")
const authUser = require("../middleware/authMiddleware")

router.post("/new_blog_added", blog_model.uploadBlogImg, blogs_controller.new_blog_added)
router.post("/edited_blog/:id", authUser, blog_model.uploadBlogImg, blogs_controller.edited_Blog)


module.exports = router;