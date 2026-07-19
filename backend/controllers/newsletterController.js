/**
 * Newsletter Controller — newsletter.json persistence
 */
const path = require('path');
const { readJson, writeJson } = require('../utils/fileStore');

const newsletterPath = path.join(__dirname, '..', 'data', 'newsletter.json');
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** POST /api/newsletter */
async function subscribe(req, res) {
  try {
    const { email } = req.body;

    if (!email || !EMAIL_REGEX.test(String(email).trim())) {
      return res.status(400).json({ message: 'Please enter a valid email address' });
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    const subscribers = await readJson(newsletterPath, []);

    if (subscribers.includes(normalizedEmail)) {
      return res.status(200).json({ message: 'You are already subscribed' });
    }

    subscribers.push(normalizedEmail);
    await writeJson(newsletterPath, subscribers);

    res.status(201).json({ message: 'Subscribed successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to subscribe', error: error.message });
  }
}

module.exports = { subscribe };
