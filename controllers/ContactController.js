// ─── Controller: Contact ─────────────────────────────────────────────────────
// Handles request/response logic for contact form submissions.

const Contact = require("../models/Contact");

const ContactController = {
  /** POST /api/contact  — body: { name, email, message } */
  submit(req, res) {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: "name, email, and message are all required",
      });
    }

    Contact.create({ name, email, message });

    res.status(201).json({
      success: true,
      message: "Your message has been received. We'll get back to you shortly!",
    });
  },
};

module.exports = ContactController;
