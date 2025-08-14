const mongoose = require("mongoose");

mongoose.connect("mongodb://localhost/internship-e-commerce")
    .then(() => console.log(`Connected to MongoDB...`))
    .catch(err => console.log(`Could not connected mongodb...`))