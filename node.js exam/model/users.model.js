const mongoose = require("mongoose")

const userSchema = mongoose.Schema({
    fullName: {
        type: String,
        require: true
    },
    email: {
        type: String,
        require: true
    },
    password: {
        type: String,
        require: true
    },
    shortName: {
        type: String,
        require: true
    },
    createdAt: {
        type: Date,
        default: Date.now   // Automatically store current date/time
    }
})

const users_model = mongoose.model("users", userSchema);
module.exports = users_model;