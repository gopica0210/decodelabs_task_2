const express = require('express');
const router = express.Router();
const { getWishlist, addToWishlist, deleteWishlistItem } = require('../controllers/wishlistController');

router.get('/', getWishlist);
router.post('/', addToWishlist);
router.delete('/:id', deleteWishlistItem);

module.exports = router;
