const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const Product = require("./models/Product");

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.get("/", (req,res) => {
    res.send("MEN'S Backend is Running!");

});

app.post("/api/products", async (req, res) => {
    try {
        const product = new Product(req.body);
        await product.save();

        res.json(product);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.get("/api/products", async (req,res) => {
    try {
        const products = await Product.find();
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.delete("/api/products/:id", async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);

        if (!product) {
            return res.status(404).json({message: "Product not found"});
        }

        res.json({message: "Product deleted"});
    } catch (error) {
        res.status(500).json({ message: error.message});
    }
});

app.put("/api/products/:id", async (req, res) => {
    try {
        const product = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new: true}
        );

        if (!product) {
            return res.status(404).json({message: "Product not found"});
        }

        res.json(product);
    } catch(error) {
        res.status(500).json({message: error.message});
    }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
})