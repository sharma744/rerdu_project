// ─── Controller: Tracker ─────────────────────────────────────────────────────
// Handles request/response logic for price history and alerts.

const Product     = require("../models/Product");
const PriceHistory = require("../models/PriceHistory");

const TrackerController = {
  /** GET /api/tracker/:productName  — price history for best-matching product */
  getHistory(req, res) {
    const query = req.params.productName.toLowerCase();

    // Find closest matching product
    const allProducts = Product.findAll();
    const match = allProducts.find(
      (p) =>
        p.name.toLowerCase().includes(query) ||
        query.includes(p.name.toLowerCase().split(" ")[0])
    );

    if (!match) {
      const suggestions = allProducts
        .map((p) => p.name)
        .filter((n) => n.toLowerCase().startsWith(query[0]))
        .slice(0, 5);

      return res.status(404).json({
        success: false,
        message: `No product found matching "${req.params.productName}"`,
        suggestions,
      });
    }

    const history     = PriceHistory.getByProductId(match.id);
    const stats       = PriceHistory.computeStats(history, match.bestPrice);

    res.json({
      success:   true,
      product:   match.name,
      productId: match.id,
      stats,
      history,
      platforms: match.prices,
    });
  },

  /** POST /api/tracker/alert  — body: { productId, targetPrice, email } */
  createAlert(req, res) {
    const { productId, targetPrice, email } = req.body;

    if (!productId || !targetPrice || !email) {
      return res.status(400).json({
        success: false,
        message: "productId, targetPrice, and email are required",
      });
    }

    const product = Product.findById(productId);
    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    const alert = PriceHistory.createAlert({
      productId,
      productName: product.name,
      targetPrice,
      email,
    });

    res.status(201).json({
      success: true,
      message: `Alert set! You'll be notified at ${email} when "${product.name}" drops below ₹${targetPrice}`,
      alert,
    });
  },

  /** GET /api/tracker/alerts  — list all alerts (debug/admin) */
  listAlerts(req, res) {
    const alerts = PriceHistory.getAllAlerts();
    res.json({ success: true, count: alerts.length, alerts });
  },
};

module.exports = TrackerController;
