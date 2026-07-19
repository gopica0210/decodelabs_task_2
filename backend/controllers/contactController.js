/**
 * Contact Controller — contacts.json persistence
 */
const path = require('path');
const { readJson, writeJson } = require('../utils/fileStore');

const contactsPath = path.join(__dirname, '..', 'data', 'contacts.json');
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** POST /api/contact */
async function createContact(req, res) {
  try {
    const { name, email, message, subject = '' } = req.body;

    if (!name || !String(name).trim()) {
      return res.status(400).json({ message: 'Name is required' });
    }

    if (!email || !EMAIL_REGEX.test(String(email).trim())) {
      return res.status(400).json({ message: 'Valid email is required' });
    }

    if (!message || !String(message).trim()) {
      return res.status(400).json({ message: 'Message is required' });
    }

    const messages = await readJson(contactsPath, []);
    const contact = {
      id: Date.now(),
      name: String(name).trim(),
      email: String(email).trim(),
      subject: String(subject).trim(),
      message: String(message).trim(),
      createdAt: new Date().toISOString(),
    };

    messages.push(contact);
    await writeJson(contactsPath, messages);

    res.status(201).json({ message: 'Message sent successfully', contact });
  } catch (error) {
    res.status(500).json({ message: 'Failed to send message', error: error.message });
  }
}

module.exports = { createContact };
