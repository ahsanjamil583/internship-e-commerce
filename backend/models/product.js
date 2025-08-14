const mongoose = require("mongoose");
const Joi = require("joi");

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    category: {
        type :String,
        required: true
    },
    price: {
        type: Number,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    size: {
        type: String,
        required: true,
    },
    image: {
        type: String,
        required: true,
    },
    location: {
        type: String,
    }
}, {timestamps: true});


const Product = mongoose.model('Product', productSchema);

function validateProduct(product) {
    const Schema = Joi.object({
        name: Joi.string(),
        category: Joi.string().required(),
        price: Joi.number().required(),
        description: Joi.string().required(),
        size: Joi.string().required(),
        image: Joi.string().required(),
        location: Joi.string().required(),
    });
    return Schema.validate(product);
}

module.exports.Product = Product;
module.exports.validateProduct = validateProduct;