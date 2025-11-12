// models/product.js
const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  category: { type: String, required: true }, // e.g., "women", "men", "accessories"
  image: { type: String, required: true },
  description: { type: String },
  stock: { type: Number, default: 10 }
});

module.exports = mongoose.model("Product", productSchema);
