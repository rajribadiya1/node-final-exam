const userModel = require("../model/users.model");
const blog_model = require("../model/blogs_model");


module.exports.Dashboard = async (req, res) => {

    try {
        const userID = req.cookies.userID

        const user_info = await userModel.findById(userID)
        const all_blogs = await blog_model.find({ authorId: userID });
        console.log(user_info);
        res.render("user_dashboard", { myBlogs: all_blogs, user_info, totalBlogs: all_blogs.length });

    } catch (error) {
        console.log(error.message);

    }

}

module.exports.new_registration = async (req, res) => {

    let { fullName, email, password, confirmPassword } = req.body
    const userExist = await userModel.findOne({ email: email })

    try {

        if (!userExist) {
            console.log('user not exist');


            const parts = fullName.split(' ');
            const shortName = parts.map(part => part[0].toUpperCase()).join('');
            req.body.shortName = shortName


            if (confirmPassword == password) {
                console.log('password match');

                const new_user = await userModel.create({ fullName, email, password, shortName })

                if (new_user) {
                    console.log("new user created successfuly");
                    res.redirect("/login");
                } else {
                    console.log("new user can't created ");
                    res.redirect("/user/new_registartion");
                }

            } else {
                res.redirect("/register");
                console.log("password is not match with conform password");
            }

        } else {
            console.log('USer already register. please login');
        }

    } catch (error) {
        console.log(error.message);
        return
    }


}

module.exports.login_user = async (req, res) => {

    try {
        console.log(req.body);
        let { email, password } = req.body
        const userExist = await userModel.findOne({ email: email });

        if (userExist) {

            if (userExist.password == password) {
                res.cookie('userID', userExist._id, { maxAge: 60 * 60 * 1000 });
                res.redirect("/user/dashboard");

            } else {
                console.log('password not match');
                res.redirect("/login");
            }


        } else {
            console.log('user not exist , please logIn');
            res.redirect("/register");
        }
    } catch (e) {
        console.log(err.message);
        return
    }

}

module.exports.editBlog = async (req, res) => {
    try {
        const id = req.params.id
        const blog = await blog_model.findById(id)
        res.render("edit-blog", { blog })
    } catch (error) {
        console.log(error.message);
        return
    }
}

module.exports.deleteBlog = async (req, res) => {
    try {
        const id = req.params.id;
        const deleteBlog = await blog_model.findByIdAndDelete(id);

        if (deleteBlog) {
            console.log("Blog deleted successfully");
            // redirect back if header exists, otherwise go to dashboard
            res.redirect(req.get('referer') || '/user/dashboard');
        } else {
            console.log("Blog not found, cannot delete");
            res.redirect("/user/dashboard");
        }
    } catch (error) {
        console.log(error.message);
        res.redirect("/user/dashboard");
    }
}


module.exports.changePassword = async (req, res) => {
    try {

        const userID = req.cookies.userID;
        const oldUserDetails = await userModel.findById(userID);

        const { old_pass, new_pass, confirm_pass } = req.body;

        if (oldUserDetails.password == old_pass) {

            if (new_pass == confirm_pass) {

                const password_changed = await userModel.findByIdAndUpdate(userID, { password: confirm_pass })
                if (password_changed) {
                    console.log(' successfully chnaged !!');
                    res.redirect("/user/dashboard");
                }

            } else {
                console.log('new passsword is not');
                res.redirect("/");

            }

        } else {
            console.log('old passsword is not');
            res.redirect("/");
        }


    } catch (error) {
        console.log(error.message);
        return
    }
}