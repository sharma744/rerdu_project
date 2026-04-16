// ─── Routes: /api/contact ────────────────────────────────────────────────────
const express            = require("express");
const router             = express.Router();
const ContactController  = require("../controllers/ContactController");

router.post("/", ContactController.submit);

module.exports = router;
