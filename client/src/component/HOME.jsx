import React, { useState, useEffect } from "react";
import baseURL from "../instance.js";
import { MdDelete } from "react-icons/md";
import { FaPen } from "react-icons/fa";
import { motion } from "motion/react";

const HOME = () => {
  const [Bookinfo, setBookinfo] = useState({
    Author: "",
    Title: "",
    Bookname: "",
    price: "",
    date: "",
  });

  const [books, setBooks] = useState([]);
  const [editId, setEditId] = useState(null); // Track which book is being edited

  // Fetch books
  const gettingData = async () => {
    try {
      const { data } = await baseURL.get("/getting");
      setBooks(data);
    } catch (error) {
      console.log(error.message);
    }
  };

  useEffect(() => {
    gettingData();
  }, []);


  const handledelete = async (id) => {
    try {
      const { data } = await baseURL.delete(`/deleted/${id}`);
      if (data?.status === 1) {
        gettingData();
      }
    } catch (error) {
      console.error(error.message);
    }
  };


  const handleChanging = (e) => {
    const { name, value } = e.target;
    setBookinfo((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle edit click
  const handleEdit = (book) => {
    setBookinfo({
      Author: book.Author,
      Title: book.Title,
      Bookname: book.Bookname,
      price: book.price,
      date: book.date ? book.date.split("T")[0] : "", 
    });
    setEditId(book._id);
  };


  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
   
        const { data } = await baseURL.put(`/updateBook/${editId}`, Bookinfo);
        if (data?.status) {
          gettingData();
          setEditId(null); 
        }
      } else {
  
        const { data } = await baseURL.post("/addBook", Bookinfo);
        if (data?.Success) {
          gettingData();
        }
      }

      // Clear form
      setBookinfo({
        Author: "",
        Title: "",
        Bookname: "",
        price: "",
        date: "",
      });
    } catch (err) {
      console.log(err.message);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-5xl">
        <h2 className="text-2xl font-semibold mb-6 text-gray-800 text-center">
          {editId ? "Edit Book" : "Add New Book"}
        </h2>

        {/* Add/Edit Form */}
        <form onSubmit={onSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { label: "Bookname", placeholder: "Book name" },
              { label: "Title", placeholder: "Book title" },
              { label: "Author", placeholder: "Author" },
              { label: "price", placeholder: "Selling price" },
            ].map((field, idx) => (
              <div className="flex flex-col" key={idx}>
                <label className="mb-2 font-medium text-gray-700">
                  {field.label}
                </label>
                <input
                  type="text"
                  placeholder={field.placeholder}
                  className="border px-3 py-2 rounded-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                  required
                  name={field.label}
                  value={Bookinfo[field.label]}
                  onChange={handleChanging}
                />
              </div>
            ))}

            {/* Publish date */}
            <div className="flex flex-col md:col-span-2">
              <label className="mb-2 font-medium text-gray-700">
                Publish Date
              </label>
              <input
                type="date"
                className="border px-3 py-2 rounded-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                required
                name="date"
                value={Bookinfo.date}
                onChange={handleChanging}
              />
            </div>
          </div>

          <motion.div
            whileTap={{ scale: 0.9 }}
            className="flex justify-end mt-8"
          >
            <button
              type="submit"
              className="bg-black text-white px-6 py-2 rounded-sm 
                       border border-black 
                       hover:bg-amber-50 hover:text-black 
                       transition-all duration-300 ease-in-out"
            >
              {editId ? "Update" : "Submit"}
            </button>
          </motion.div>
        </form>

        {/* Book table */}
        <div className="mt-10 overflow-x-auto">
          <table className="w-full text-left border-collapse border border-gray-200">
            <thead className="bg-gray-50">
              <tr>
                {["Book Name", "Book Title", "Author", "Price", "Date"].map(
                  (heading, idx) => (
                    <th
                      key={idx}
                      className="px-6 py-3 text-sm font-semibold text-gray-700 border-b border-gray-200"
                    >
                      {heading}
                    </th>
                  )
                )}
                <th className="px-6 py-3 text-sm font-semibold text-gray-700 border-b border-gray-200">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {books.map((book) => (
                <tr
                  key={book._id}
                  className="hover:bg-gray-50 transition-colors duration-200"
                >
                  <td className="px-6 py-3">{book.Bookname}</td>
                  <td className="px-6 py-3">{book.Title}</td>
                  <td className="px-6 py-3">{book.Author}</td>
                  <td className="px-6 py-3">${book.price}</td>
                  <td className="px-6 py-3">
                    {book.date
                      ? new Date(book.date).toLocaleDateString()
                      : "N/A"}
                  </td>
                  <td className="px-6 py-3 flex justify-center gap-4">
                    <span
                      className="p-2 rounded-full hover:bg-red-100 text-red-500 cursor-pointer transition-colors duration-200"
                      onClick={() => handledelete(book._id)}
                      title="Delete Book"
                    >
                      <MdDelete size={20} />
                    </span>
                    <span
                      className="p-2 rounded-full hover:bg-blue-100 text-blue-500 cursor-pointer transition-colors duration-200"
                      onClick={() => handleEdit(book)}
                      title="Edit Book"
                    >
                      <FaPen size={18} />
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default HOME;
