const express = require("express");
const dataBaseConnection = require("./database");
const cors = require("cors");
const router = require("./Routes/book.routes");
dataBaseConnection();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/book", router);

// Start server
app.listen(8000, () => {
  console.log("Server running on http://localhost:8000");
});
