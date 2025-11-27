const { cloudinary } = require("../config/cloudinary");
const blog_model = require("../model/blogs_model")
const user_model = require("../model/users.model")

module.exports.new_blog_added = async (req, res) => {
    try {
        const userId = req.cookies.userID;
        const userName = await user_model.findById(userId);

        req.body.authorId = userId;
        req.body.authorName = userName.fullName
        req.body.shortName = userName.shortName

        if (req.file) {
            console.log("file data CTRL::", req.file.path);
            req.body.blogImage = req.file.path // cloudinary image path store
            req.body.cloudinaryId = req.file.filename //cloudinary id store
        }

        const new_blog = await blog_model.create(req.body)

        if (new_blog) {
            res.redirect("/home");
        } else {
            res.redirect("/create");
        }

    } catch (error) {
        console.log(error.message);
        return
    }

}

module.exports.edited_Blog = async (req, res) => {
    try {

        const id = req.params.id
        const oldData = await blog_model.findById(id);

        if (req.file) {

            if (oldData.cloudinaryId) {
                await cloudinary.uploader.destroy(oldData.cloudinaryId)
            }
            req.body.blogImage = req.file.path // cloudinary image path store
            req.body.cloudinaryId = req.file.filename //cloudinary id store
        }

        const updated = await blog_model.findByIdAndUpdate(id, req.body)
        if (updated) {
            console.log("updated data : ", updated);
            res.redirect('/user/dashboard')
        } else {
            res.redirect('/user/dashboard');
            console.log("cant updated !! ! ");
        }

    } catch (error) {
        console.log(error.message);
        return
    }
}