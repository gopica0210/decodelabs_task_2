const express = require('express');
const router = express.Router();
const {
  getAllBooks,
  getBookById,
  searchBooks,
  getBooksByCategory,
  createBook,
} = require('../controllers/booksController');

router.get('/', getAllBooks);
router.get('/search', searchBooks);
router.get('/category/:category', getBooksByCategory);
router.get('/:id', getBookById);
router.post('/', createBook);

module.exports = router;
