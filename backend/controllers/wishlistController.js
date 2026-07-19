/**
 * Wishlist Controller — wishlist.json persistence
 */
const path = require('path');
const { readJson, writeJson } = require('../utils/fileStore');

const wishlistPath = path.join(__dirname, '..', 'data', 'wishlist.json');

function normalizeId(id) {
  const numeric = Number(id);
  return Number.isNaN(numeric) ? id : numeric;
}

/** GET /api/wishlist */
async function getWishlist(req, res) {
  try {
    const wishlist = await readJson(wishlistPath, []);
    res.status(200).json(wishlist);
  } catch (error) {
    res.status(500).json({ message: 'Failed to load wishlist', error: error.message });
  }
}

/** POST /api/wishlist */
async function addToWishlist(req, res) {
  try {
    const { id } = req.body;

    if (id === undefined || id === null || id === '') {
      return res.status(400).json({ message: 'Book ID is required' });
    }

    const bookId = normalizeId(id);
    const wishlist = await readJson(wishlistPath, []);

    if (!wishlist.some((item) => String(item) === String(bookId))) {
      wishlist.push(bookId);
      await writeJson(wishlistPath, wishlist);
    }

    res.status(201).json(wishlist);
  } catch (error) {
    res.status(500).json({ message: 'Failed to update wishlist', error: error.message });
  }
}

/** DELETE /api/wishlist/:id */
async function deleteWishlistItem(req, res) {
  try {
    const wishlist = await readJson(wishlistPath, []);
    const filtered = wishlist.filter((item) => String(item) !== String(req.params.id));

    if (filtered.length === wishlist.length) {
      return res.status(404).json({ message: 'Wishlist item not found' });
    }

    await writeJson(wishlistPath, filtered);
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ message: 'Failed to remove wishlist item', error: error.message });
  }
}

module.exports = {
  getWishlist,
  addToWishlist,
  deleteWishlistItem,
};
