const blog_model = require("../model/blogs_model")

module.exports.Home = async (req, res) => {
    try {
        const featuredBlogs = await blog_model.find({});
        console.log(featuredBlogs);

        res.render("home", { title: "Home", page: "home", featuredBlogs });
    } catch (e) {
        console.log(e.message);
        return false
    }
}


module.exports.Blogs = async (req, res) => {
    try {
        const blogs = await blog_model.find({});
        res.render("blogs", { title: "Blogs", page: "blogs", blogs });

    } catch (error) {
        console.log(error.message);
        return
    }
}

module.exports.Login = async (req, res) => {
    res.render("login");
}

module.exports.logout = async (req, res) => {
    res.clearCookie('userID');
    res.redirect("/login");

}

module.exports.New_blog = async (req, res) => {
    res.render("new-blog");
}

module.exports.Register = async (req, res) => {
    res.render("register");
}

module.exports.Singal_blog = async (req, res) => {
    try {
        const id = req.params.id

        const blogData = await blog_model.findById(id);
        res.render("singal-blog", { blogData });
    } catch (error) {
        console.log(error.message);
    }
}

