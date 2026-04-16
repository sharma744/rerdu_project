// ─── Routes: /api/products ───────────────────────────────────────────────────
const express           = require("express");
const router            = express.Router();
const ProductController = require("../controllers/ProductController");

router.get("/",           ProductController.getAll);
router.get("/categories", ProductController.getCategories);
router.get("/:id",        ProductController.getById);

module.exports = router;
