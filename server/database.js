const mongoose = require("mongoose");

const dataBaseConnection = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/books");
    console.log("Connected!");
  } catch (err) {
    console.log("Not Connected!", err.message);
  }
};

module.exports = dataBaseConnection;

