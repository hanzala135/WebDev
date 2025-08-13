const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
  Author: { type: String, required: true },
  Title: { type: String, required: true },
  Bookname: { type: String, required: true },
  date: { type: Date, default: Date.now },
  price: { type: String, required: true },
});

const Book = mongoose.model("Books", bookSchema);

module.exports = Book;
