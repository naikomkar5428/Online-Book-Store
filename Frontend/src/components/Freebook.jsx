import React from "react";
import Cards from "./Cards";
import { useBooks } from "../context/BooksProvider";

function Freebook() {
  const { rawBooks } = useBooks();
  const book = rawBooks.filter((b) => b.category === "Free");

  return (
    <>
      <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 pt-6 pb-12">
        <div>
          <h1 className="font-semibold text-xl pb-2">Free Offered Courses</h1>
          <p>
            Explore a selection of free introductory courses and books chosen
            to help you get started quickly — from programming fundamentals to
            creative design techniques. Perfect for learners on a budget.
          </p>
        </div>

        <div className="mt-6 -mx-4 px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {book.map((item) => (
              <Cards key={item.id} item={item} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default Freebook;
