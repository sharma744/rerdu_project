// ─── Model: Product ───────────────────────────────────────────────────────────
// Holds the product data and exposes query methods.
// In a real app this would talk to a database (MongoDB, MySQL, etc.)

const products = [
  {
    id: 1,
    name: "Samsung Galaxy M14",
    category: "Mobiles",
    image: "mobile.jpeg",
    description: "6.6\" FHD+ display, 50MP camera, 6000mAh battery",
    prices: [
      { platform: "Amazon",   price: 12999, url: "https://amazon.in",   inStock: true  },
      { platform: "Flipkart", price: 11999, url: "https://flipkart.com", inStock: true  },
      { platform: "Meesho",   price: 13499, url: "https://meesho.com",   inStock: false },
    ],
  },
  {
    id: 2,
    name: "Redmi Note 13",
    category: "Mobiles",
    image: "mobile.jpeg",
    description: "6.67\" AMOLED, 108MP camera, 5000mAh battery",
    prices: [
      { platform: "Amazon",   price: 16999, url: "https://amazon.in",    inStock: true },
      { platform: "Flipkart", price: 15999, url: "https://flipkart.com", inStock: true },
    ],
  },
  {
    id: 3,
    name: "HP Laptop 15s",
    category: "Laptops",
    image: "laptop.jpeg",
    description: "Intel Core i3, 8GB RAM, 512GB SSD, 15.6\" display",
    prices: [
      { platform: "Amazon",   price: 38999, url: "https://amazon.in",    inStock: true },
      { platform: "Flipkart", price: 36999, url: "https://flipkart.com", inStock: true },
    ],
  },
  {
    id: 4,
    name: "Lenovo IdeaPad Slim 3",
    category: "Laptops",
    image: "laptop.jpeg",
    description: "Ryzen 5, 8GB RAM, 512GB SSD, 15.6\" FHD",
    prices: [
      { platform: "Amazon",   price: 42999, url: "https://amazon.in",    inStock: false },
      { platform: "Flipkart", price: 41499, url: "https://flipkart.com", inStock: true  },
    ],
  },
  {
    id: 5,
    name: "boAt Rockerz 450",
    category: "Electronics",
    image: "electronics.jpeg",
    description: "Wireless Bluetooth Headphones, 15hr battery",
    prices: [
      { platform: "Amazon",   price: 1299, url: "https://amazon.in",    inStock: true },
      { platform: "Flipkart", price: 999,  url: "https://flipkart.com", inStock: true },
      { platform: "Meesho",   price: 1099, url: "https://meesho.com",   inStock: true },
    ],
  },
  {
    id: 6,
    name: "Philips Trimmer BT3231",
    category: "Electronics",
    image: "electronics.jpeg",
    description: "Cordless beard trimmer, 60min runtime",
    prices: [
      { platform: "Amazon",   price: 799, url: "https://amazon.in",    inStock: true },
      { platform: "Flipkart", price: 699, url: "https://flipkart.com", inStock: true },
    ],
  },
  {
    id: 7,
    name: "Nivia Football",
    category: "Sports",
    image: "sports.jpeg",
    description: "Size 5 PVC football for outdoor play",
    prices: [
      { platform: "Amazon",   price: 349, url: "https://amazon.in",    inStock: true },
      { platform: "Flipkart", price: 299, url: "https://flipkart.com", inStock: true },
    ],
  },
  {
    id: 8,
    name: "Cosco Badminton Set",
    category: "Sports",
    image: "sports.jpeg",
    description: "2 rackets + 3 shuttlecocks combo",
    prices: [
      { platform: "Amazon",   price: 599, url: "https://amazon.in",    inStock: true },
      { platform: "Flipkart", price: 549, url: "https://flipkart.com", inStock: true },
    ],
  },
  {
    id: 9,
    name: "Campus Casual Sneakers",
    category: "Fashion",
    image: "fashion.jpeg",
    description: "Lightweight running shoes, sizes 6-11",
    prices: [
      { platform: "Amazon",   price: 799, url: "https://amazon.in",    inStock: true },
      { platform: "Flipkart", price: 699, url: "https://flipkart.com", inStock: true },
    ],
  },
  {
    id: 10,
    name: "Mamaearth Vitamin C Face Wash",
    category: "Beauty",
    image: "beauty.jpeg",
    description: "100ml, with Turmeric for glowing skin",
    prices: [
      { platform: "Amazon",   price: 249, url: "https://amazon.in",    inStock: true },
      { platform: "Flipkart", price: 199, url: "https://flipkart.com", inStock: true },
      { platform: "Meesho",   price: 179, url: "https://meesho.com",   inStock: true },
    ],
  },
  {
    id: 11,
    name: "Lakme Absolute Matte Lipstick",
    category: "Beauty",
    image: "beauty.jpeg",
    description: "Long-lasting matte finish, 12 shades",
    prices: [
      { platform: "Amazon",   price: 399, url: "https://amazon.in",    inStock: true },
      { platform: "Flipkart", price: 349, url: "https://flipkart.com", inStock: true },
    ],
  },
  {
    id: 12,
    name: "Mi Smart Band 7",
    category: "Electronics",
    image: "electronics.jpeg",
    description: "1.62\" AMOLED, SpO2, 14-day battery",
    prices: [
      { platform: "Amazon",   price: 2999, url: "https://amazon.in",    inStock: true  },
      { platform: "Flipkart", price: 2799, url: "https://flipkart.com", inStock: false },
    ],
  },
];

// ── Helper: attach bestPrice & bestPlatform to a product object ───────────────
function withBestPrice(product) {
  const available = product.prices.filter((p) => p.inStock);
  const best = available.reduce(
    (min, p) => (p.price < min.price ? p : min),
    available[0] || product.prices[0]
  );
  return { ...product, bestPrice: best?.price, bestPlatform: best?.platform };
}

// ── Model methods ─────────────────────────────────────────────────────────────

const Product = {
  /** Return all products, optionally filtered */
  findAll({ search, category, maxPrice } = {}) {
    let result = [...products];

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    if (category) {
      result = result.filter(
        (p) => p.category.toLowerCase() === category.toLowerCase()
      );
    }

    if (maxPrice) {
      const max = parseFloat(maxPrice);
      result = result.filter((p) =>
        p.prices.some((pr) => pr.price <= max && pr.inStock)
      );
    }

    return result.map(withBestPrice);
  },

  /** Return a single product by id */
  findById(id) {
    return products.find((p) => p.id === parseInt(id)) || null;
  },

  /** Return all unique category names */
  getCategories() {
    return [...new Set(products.map((p) => p.category))];
  },

  /** Return products under a price limit (in-stock only) */
  findUnderPrice(maxPrice) {
    return products
      .filter((p) => p.prices.some((pr) => pr.price <= maxPrice && pr.inStock))
      .map((p) => {
        const best = p.prices
          .filter((pr) => pr.price <= maxPrice && pr.inStock)
          .reduce((min, pr) => (pr.price < min.price ? pr : min));
        return {
          id: p.id,
          name: p.name,
          category: p.category,
          image: p.image,
          description: p.description,
          bestPrice: best.price,
          bestPlatform: best.platform,
          bestUrl: best.url,
        };
      });
  },
};

module.exports = Product;
