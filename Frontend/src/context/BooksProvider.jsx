import React, { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

const BooksContext = createContext();

export function useBooks() {
  return useContext(BooksContext);
}

export function BooksProvider({ children }) {
  const [books, setBooks] = useState([]);
  const [query, setQuery] = useState("");

  // fetch function with fallbacks
  const fetchBooks = async () => {
    try {
      const res = await axios.get("http://localhost:4001/book");
      setBooks(res.data);
      return;
    } catch (e) {
      console.warn("backend unavailable, trying /list.json", e.message || e);
    }
    try {
      const resLocal = await axios.get("/list.json");
      setBooks(resLocal.data);
      return;
    } catch (e) {
      console.warn("/list.json not available", e.message || e);
    }
    // last resort inline
    setBooks([
      { id: 1, name: "Story Book", title: "Sample story book", price: 0, category: "Free", image: "https://img.freepik.com/free-vector/hand-drawn-flat-design-stack-books-illustration_23-2149341897.jpg" },
      { id: 2, name: "Art Book", title: "Creative art basics", price: 0, category: "Free", image: "https://img.freepik.com/free-vector/books-and-cup-illustration_23-2149341897.jpg" },
      { id: 3, name: "Programming Book", title: "Learn to code", price: 0, category: "Free", image: "https://img.freepik.com/free-vector/programming-books-illustration_23-2149341897.jpg" }
    ]);
  };

  useEffect(() => {
    fetchBooks();
    const id = setInterval(fetchBooks, 5000); // poll every 5s
    return () => clearInterval(id);
  }, []);

  const filtered = books.filter((b) => {
    if (!query) return true;
    const q = query.toLowerCase();
    return (
      (b.name && b.name.toLowerCase().includes(q)) ||
      (b.title && b.title.toLowerCase().includes(q)) ||
      (b.category && b.category.toLowerCase().includes(q))
    );
  });

  return (
    <BooksContext.Provider value={{ books: filtered, rawBooks: books, query, setQuery }}>
      {children}
    </BooksContext.Provider>
  );
}

export default BooksProvider;
