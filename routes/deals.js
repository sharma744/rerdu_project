// ─── Routes: /api/deals ──────────────────────────────────────────────────────
const express        = require("express");
const router         = express.Router();
const DealController = require("../controllers/DealController");

router.get("/",           DealController.getAll);
router.get("/:maxPrice",  DealController.getByPrice);

module.exports = router;
