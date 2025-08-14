const express = require("express");
const { validateProduct, Product } = require("../models/product");
const router = express.Router();


router.post("/", async (req, res) => {
    const result = validateProduct(req.body);
    if(result.error) return res.status(400).send(result.error.details);

    try {
        const product = await Product({
            name: req.body.name,
            category: req.body.category,
            price: req.body.price,
            description: req.body.description,
            size: req.body.size,
            image: req.body.image,
            location: req.body.location,
        });
        await product.save();
        res.status(200).send(product);
    } catch (error) {
        res.status(500).send(error);
    }
});

router.get("/", async (req, res) => {
    try {
        const products = await Product.find();
        res.status(200).send(products);
    } catch (error) {
        res.status(500).send(error);
    }
});


router.get("/category", async (req, res) => {
  try {
    let filter = {};

    if (req.query.category) {
      filter.category = req.query.category;
    }
    if (req.query.location) {
      filter.location = req.query.location;
    }
    if (req.query.size) {
      filter.size = req.query.size;
    }
    if (req.query.price) {
      filter.price = req.query.price;
    }

    const products = await Product.find(filter);
    res.status(200).send(products);
  } catch (error) {
    res.status(500).send(error.message || error);
  }
});

router.get("/:id", async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if(!product) return res.status(404).send("The product was not found with the given Id.");
        res.status(200).send(product);
    } catch (error) {
        res.status(500).send(error);
    }
});




router.put("/:id", async (req, res) => {
    const result = validateProduct(req.body);
    if(result.error) return res.status(400).send(result.error.details);

    try {
        const product = await Product.findByIdAndUpdate(
            req.params.id,
            {
                name: req.body.name,
                category: req.body.category,
                price: req.body.price,
                description: req.body.description,
                size: req.body.size,
                image: req.body.image,
                location: req.body.location,
            },
            {new: true}
        )
        if(!product) return res.status(404).send("The product was not found with the given Id.");
        res.status(200).send(product);
    } catch (error) {
        res.status(500).send(error);
    }
});

router.delete("/:id", async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);
        if(!product) return res.status(404).send("The product was not found with the given Id.");
        res.status(200).send(product);
    } catch (error) {
        res.status(500).send(error);
    }
});


module.exports = router;