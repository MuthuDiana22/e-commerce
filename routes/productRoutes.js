const express = require("express");
const router = express.Router();
const {
  addProduct,
  getProducts,
  updateProduct,
  deleteProduct
} = require("../controllers/productController");
const {
  authMiddleware,
  adminMiddleware

} = require("../middleware/authMiddleware");

// Routes
router.post("/",authMiddleware, adminMiddleware,addProduct);       // Add product
router.get("/", getProducts);       // Get all products
router.put("/:id",authMiddleware, adminMiddleware, updateProduct);  // Edit product
router.delete("/:id",authMiddleware, adminMiddleware, deleteProduct); // Delete product

module.exports = router;
