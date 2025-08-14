const mongoose = require("mongoose");
const Joi = require("joi");

const userSchema = new mongoose.Schema({
    name: {
        type: String, 
        required: true,
    },
    email: {
        type :String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    image: {
        type: String,
        default: "https://ik.imagekit.io/ahsan45/Media/ahsan.jpg?updatedAt=1754635039516",
    },
    role: {
        type: String,
        enum: ["user", "admin"],
        default: "user"
    }
}, {timestamps: true});


const User = mongoose.model('User', userSchema);

function validateUser(user) {
    const Schema = Joi.object({
        name: Joi.string(),
        email :Joi.string(),
        password: Joi.string(),
        role: Joi.string(),
        image: Joi.string(),
    });
    return Schema.validate(user);
}

module.exports.User = User;
module.exports.validateUser = validateUser;