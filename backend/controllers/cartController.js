/**
 * Cart Controller — cart.json persistence
 */
const path = require('path');
const { readJson, writeJson } = require('../utils/fileStore');

const cartPath = path.join(__dirname, '..', 'data', 'cart.json');

function normalizeId(id) {
  const numeric = Number(id);
  return Number.isNaN(numeric) ? id : numeric;
}

/** GET /api/cart */
async function getCart(req, res) {
  try {
    const cart = await readJson(cartPath, []);
    res.status(200).json(cart);
  } catch (error) {
    res.status(500).json({ message: 'Failed to load cart', error: error.message });
  }
}

/** POST /api/cart */
async function addToCart(req, res) {
  try {
    const { id, quantity = 1 } = req.body;

    if (id === undefined || id === null || id === '') {
      return res.status(400).json({ message: 'Book ID is required' });
    }

    const qty = Number(quantity);
    if (Number.isNaN(qty) || qty < 1) {
      return res.status(400).json({ message: 'Quantity must be a number greater than 0' });
    }

    const bookId = normalizeId(id);
    const cart = await readJson(cartPath, []);
    const existing = cart.find((item) => String(item.id) === String(bookId));

    if (existing) {
      existing.quantity += qty;
    } else {
      cart.push({ id: bookId, quantity: qty });
    }

    await writeJson(cartPath, cart);
    res.status(201).json(cart);
  } catch (error) {
    res.status(500).json({ message: 'Failed to update cart', error: error.message });
  }
}

/** PUT /api/cart/:id */
async function updateCart(req, res) {
  try {
    const { quantity } = req.body;
    const qty = Number(quantity);

    if (Number.isNaN(qty) || qty < 1) {
      return res.status(400).json({ message: 'Quantity must be a number greater than 0' });
    }

    const cart = await readJson(cartPath, []);
    const item = cart.find((entry) => String(entry.id) === String(req.params.id));

    if (!item) {
      return res.status(404).json({ message: 'Cart item not found' });
    }

    item.quantity = qty;
    await writeJson(cartPath, cart);

    res.status(200).json(cart);
  } catch (error) {
    res.status(500).json({ message: 'Failed to update cart item', error: error.message });
  }
}

/** DELETE /api/cart/:id */
async function deleteCartItem(req, res) {
  try {
    const cart = await readJson(cartPath, []);
    const filtered = cart.filter((item) => String(item.id) !== String(req.params.id));

    if (filtered.length === cart.length) {
      return res.status(404).json({ message: 'Cart item not found' });
    }

    await writeJson(cartPath, filtered);
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ message: 'Failed to remove cart item', error: error.message });
  }
}

module.exports = {
  getCart,
  addToCart,
  updateCart,
  deleteCartItem,
};
