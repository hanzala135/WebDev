import axios from "axios";

export default axios.create({
  baseURL: "http://localhost:8000/book", // adjust to your backend path
});
