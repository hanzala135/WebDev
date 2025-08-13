const Book = require("../Models/Books.models");

const handleBookControlAdding = async (req, res) => {
  try {
    const { Author, Title, Bookname, price, date } = req.body;

    const newBook = new Book({
      Author,
      Title,
      Bookname,
      price,
      date,
    });

    const savedBook = await newBook.save();
    res.status(201).json({
      message: "Book added successfully",
      book: savedBook,
      Success: true,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error adding book",
      error: error.message,
      Success: false,
    });
  }
};

const handleBookControlUpdate = async (req, res) => {
  const { id } = req.params;
  const { Author, Title, Bookname, price, date } = req.body;

  let obj = {};
  if (Author) obj.Author = Author;
  if (Title) obj.Title = Title;
  if (Bookname) obj.Bookname = Bookname;
  if (price) obj.price = price;
  if (date) obj.date = date;

  try {
    const updated = await Book.findByIdAndUpdate(
      id,
      { $set: obj },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ status: 0, message: "Book not found" });
    }

    res.json({ status: 1, message: "Book updated", data: updated });
  } catch (error) {
    res.status(500).json({ status: 0, error: error.message });
  }
};

const handleBookControlDelete = async (req, res) => {
  const { id } = req.params;
  try {
    const deleted = await Book.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ status: 0, message: "Book not found" });
    }

    res.json({ status: 1, message: "Book deleted", data: deleted });
  } catch (error) {
    res.status(500).json({ status: 0, error: error.message });
  }
};
const handleBookControlget = async (req, res) => {
  try {
    res.json(await Book.find({}));
  } catch (error) {
    console.log(error);
  }
};
module.exports = {
  handleBookControlget,
  handleBookControlAdding,
  handleBookControlUpdate,
  handleBookControlDelete,
};
