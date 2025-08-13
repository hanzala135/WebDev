const express = require("express");
const {
  handleBookControlget,
  handleBookControlAdding,
  handleBookControlUpdate,
  handleBookControlDelete,
} = require("../controller/book.js");
const router = express.Router();
router.post("/addBook", handleBookControlAdding);
router.put("/update/:id", handleBookControlUpdate);
router.delete("/deleted/:id", handleBookControlDelete);
router.get("/getting", handleBookControlget);

module.exports = router;
