// ─── Controller: Product ─────────────────────────────────────────────────────
// Handles request/response logic for product-related endpoints.
// Calls the Product model for data; never touches raw data directly.

const Product = require("../models/Product");

const ProductController = {
  /** GET /api/products?search=&category=&maxPrice= */
  getAll(req, res) {
    const { search, category, maxPrice } = req.query;
    const products = Product.findAll({ search, category, maxPrice });
    res.json({ success: true, count: products.length, products });
  },

  /** GET /api/products/categories */
  getCategories(req, res) {
    const categories = Product.getCategories();
    res.json({ success: true, categories });
  },

  /** GET /api/products/:id */
  getById(req, res) {
    const product = Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }
    res.json({ success: true, product });
  },
};

module.exports = ProductController;
