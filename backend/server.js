const express = require("express");
const dotenv = require("dotenv").config();
const cors = require("cors");

const app = express();


require("./connectionDB/Connection");
const users = require("./routes/users");
const products = require("./routes/products");


app.use(express.json());
app.use(cors());
app.use("/users", users);
app.use("/products", products);



const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`Listening on port ${port}...`))