const express = require("express");
const mongoose = require("mongoose");
const Product = require("./model/product.model.js");
const app = express();

// Middleware to parse JSON bodies
app.use(express.json());
app.use(express.urlencoded({ extended: false })); // for parsing application/x-www-form-urlencoded

// routes
app.use('/api/products', productRoutes);


app.get("/", (req, res) => {
  res.send("Hello World from API serve updated");
});



mongoose.connect("mongodb+srv://wangitukulu_db_user:UXxXqX7OWGOiMXOl@backenddb.jkoaqh7.mongodb.net/Node-API?retryWrites=true&w=majority&appName=Backenddb")
    .then(() => {
        console.log("Connected to MongoDB");
        
        app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
    })
    .catch(() => {
        console.log("connection failed!");
    });








