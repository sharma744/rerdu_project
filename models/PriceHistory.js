// ─── Model: PriceHistory ──────────────────────────────────────────────────────
// Manages 30-day price history data and price drop alerts.
// In a real app this would persist to a database.

const Product = require("./Product");

// Auto-generate 30-day history for every product on startup
const historyStore = {};

function generateHistory(product) {
  const bestPrice = Math.min(...product.prices.map((p) => p.price));
  const history = [];
  const now = Date.now();
  for (let i = 29; i >= 0; i--) {
    const variance = Math.floor((Math.random() - 0.4) * bestPrice * 0.12);
    history.push({
      date: new Date(now - i * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      price: bestPrice + variance,
    });
  }
  return history;
}

// Seed history for all products
Product.findAll().forEach((p) => {
  historyStore[p.id] = generateHistory(p);
});

// In-memory alert store
const alertStore = [];

const PriceHistory = {
  /** Get 30-day history for a product by id */
  getByProductId(productId) {
    return historyStore[productId] || [];
  },

  /** Compute stats from a history array */
  computeStats(history, currentBestPrice) {
    const prices = history.map((h) => h.price);
    return {
      current:     currentBestPrice,
      allTimeLow:  Math.min(...prices),
      allTimeHigh: Math.max(...prices),
      average:     Math.round(prices.reduce((a, b) => a + b, 0) / prices.length),
    };
  },

  /** Save a price alert */
  createAlert({ productId, productName, targetPrice, email }) {
    const alert = {
      id:          alertStore.length + 1,
      productId:   parseInt(productId),
      productName,
      targetPrice: parseFloat(targetPrice),
      email,
      createdAt:   new Date().toISOString(),
    };
    alertStore.push(alert);
    return alert;
  },

  /** List all alerts */
  getAllAlerts() {
    return alertStore;
  },
};

module.exports = PriceHistory;
