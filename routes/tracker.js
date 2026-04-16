// ─── Routes: /api/tracker ────────────────────────────────────────────────────
const express           = require("express");
const router            = express.Router();
const TrackerController = require("../controllers/TrackerController");

router.get("/alerts",          TrackerController.listAlerts);
router.get("/:productName",    TrackerController.getHistory);
router.post("/alert",          TrackerController.createAlert);

module.exports = router;
