require("dotenv").config();

const connectDB = require("./config/db");
const Product = require("./models/Product");
const products = require("./products.json");

const addProducts = async () => {
    await connectDB();

    await Product.deleteMany();
    await Product.insertMany(products);

    console.log("Products added");
    process.exit();
};

addProducts();