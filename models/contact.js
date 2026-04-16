// ─── Model: Contact ───────────────────────────────────────────────────────────
const messageStore = [];

const Contact = {
  create({ name, email, message }) {
    const entry = {
      id:         messageStore.length + 1,
      name,
      email,
      message,
      receivedAt: new Date().toISOString(),
    };
    messageStore.push(entry);
    console.log(`[Contact] New message from ${name} <${email}>`);
    return entry;
  },

  getAll() {
    return messageStore;
  },
};

module.exports = Contact;
