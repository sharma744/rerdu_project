// ─── Controller: Deal ────────────────────────────────────────────────────────
// Handles request/response logic for hot-deal endpoints.

const Product = require("../models/Product");

const PRICE_BUCKETS = [199, 499, 999, 1999];

const DealController = {
  /** GET /api/deals  — returns all buckets */
  getAll(req, res) {
    const deals = PRICE_BUCKETS.map((limit) => ({
      label:    `Under ₹${limit}`,
      maxPrice: limit,
      products: Product.findUnderPrice(limit),
    }));
    res.json({ success: true, deals });
  },

  /** GET /api/deals/:maxPrice  — returns products under a specific price */
  getByPrice(req, res) {
    const max = parseFloat(req.params.maxPrice);
    if (isNaN(max)) {
      return res.status(400).json({ success: false, message: "Invalid price value" });
    }
    const products = Product.findUnderPrice(max);
    res.json({ success: true, maxPrice: max, count: products.length, products });
  },
};

module.exports = DealController;
