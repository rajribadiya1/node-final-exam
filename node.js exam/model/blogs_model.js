const mongoose = require("mongoose");
const multer = require("multer");
const { storage } = require('../config/cloudinary');

const blogSchema = new mongoose.Schema({
    blogTitle: {
        type: String,
        required: true
    },
    blogCategory: {
        type: String,
        required: true
    },
    blogImage: {
        type: String,
        required: true
    },
    cloudinaryId: {// 👈 Store Cloudinary public_id,
        type: String
    },              
    blogContent: {
        type: String,
        required: true
    },
    authorId: {
        type: String,
        require: true
    },
    authorName: {
        type: String,
        required: true
    },
    shortName: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now   // Automatically store current date/time
    }
});


blogSchema.statics.uploadBlogImg = multer({ storage }).single('blogImage');

const blogs_store_model = mongoose.model("all_blogs_store", blogSchema);
module.exports = blogs_store_model;
