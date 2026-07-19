/**
 * Books Controller — CRUD and search operations for books.json
 */
const path = require('path');
const { readJson, writeJson } = require('../utils/fileStore');

const booksPath = path.join(__dirname, '..', 'data', 'books.json');

/** GET /api/books */
async function getAllBooks(req, res) {
  try {
    const books = await readJson(booksPath, []);
    res.status(200).json(books);
  } catch (error) {
    res.status(500).json({ message: 'Failed to load books', error: error.message });
  }
}

/** GET /api/books/:id */
async function getBookById(req, res) {
  try {
    const books = await readJson(booksPath, []);
    const book = books.find((item) => String(item.id) === String(req.params.id));

    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    res.status(200).json(book);
  } catch (error) {
    res.status(500).json({ message: 'Failed to load book', error: error.message });
  }
}

/** GET /api/books/search?q= */
async function searchBooks(req, res) {
  try {
    const { q = '' } = req.query;
    const query = String(q).trim().toLowerCase();

    if (!query) {
      return res.status(400).json({ message: 'Search query is required' });
    }

    const books = await readJson(booksPath, []);
    const matchingBooks = books.filter((book) =>
      book.title.toLowerCase().includes(query) ||
      book.author.toLowerCase().includes(query) ||
      book.category.toLowerCase().includes(query) ||
      book.description.toLowerCase().includes(query)
    );

    res.status(200).json(matchingBooks);
  } catch (error) {
    res.status(500).json({ message: 'Failed to search books', error: error.message });
  }
}

/** GET /api/books/category/:category */
async function getBooksByCategory(req, res) {
  try {
    const books = await readJson(booksPath, []);
    const category = decodeURIComponent(req.params.category);
    const filtered = books.filter((book) => book.category === category);

    res.status(200).json(filtered);
  } catch (error) {
    res.status(500).json({ message: 'Failed to load books by category', error: error.message });
  }
}

/** POST /api/books */
async function createBook(req, res) {
  try {
    const {
      title,
      author,
      price,
      category = 'General',
      description = '',
      rating = 4.5,
      publisher = 'BookNest',
      language = 'English',
      pages = 250,
      cover = 'images/assets/book-1.svg',
      featured = false,
      bestseller = false,
    } = req.body;

    if (!title || !String(title).trim()) {
      return res.status(400).json({ message: 'Book title is required' });
    }

    if (!author || !String(author).trim()) {
      return res.status(400).json({ message: 'Author is required' });
    }

    if (typeof price !== 'number' || Number.isNaN(price) || price < 0) {
      return res.status(400).json({ message: 'Price must be a valid number' });
    }

    const books = await readJson(booksPath, []);
    const maxId = books.reduce((max, book) => Math.max(max, Number(book.id) || 0), 0);

    const newBook = {
      id: maxId + 1,
      title: String(title).trim(),
      author: String(author).trim(),
      category: String(category).trim(),
      price,
      rating: Number(rating) || 4.5,
      description: String(description).trim(),
      publisher: String(publisher).trim(),
      language: String(language).trim(),
      pages: Number(pages) || 250,
      cover: String(cover).trim(),
      featured: Boolean(featured),
      bestseller: Boolean(bestseller),
    };

    books.push(newBook);
    await writeJson(booksPath, books);

    res.status(201).json(newBook);
  } catch (error) {
    res.status(500).json({ message: 'Failed to create book', error: error.message });
  }
}

module.exports = {
  getAllBooks,
  getBookById,
  searchBooks,
  getBooksByCategory,
  createBook,
};
