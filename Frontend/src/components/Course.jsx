import React from "react";
import Cards from "./Cards";
import BackHomeButton from "./BackHomeButton";
import { Link } from "react-router-dom";
import { useBooks } from "../context/BooksProvider";

function Course() {
  const { books } = useBooks();
  // show only paid courses on this page (treat price > 0 as paid)
  const paidBooks = books.filter((b) => Number(b.price) > 0);
  return (
    <>
      <div className=" max-w-screen-2xl container mx-auto md:px-20 px-4">
        <div className="mt-8 mb-6">
          <BackHomeButton />
        </div>
        <div className="mt-6 items-center justify-center text-center">
          <h1 className="text-2xl  md:text-4xl">
            We're delighted to have you{" "}
            <span className="text-pink-500"> Here! :)</span>
          </h1>
          <p className="mt-12">
            Browse our full course catalog. Each course includes clear
            objectives, estimated completion time, and recommended prerequisites.
            Use the search bar to quickly find topics, categories, or keywords.
          </p>
          <Link to="/">
            <button className="mt-6 bg-pink-500 text-white px-4 py-2 rounded-md hover:bg-pink-700 duration-300">
              Back
            </button>
          </Link>
        </div>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {paidBooks && paidBooks.length ? (
            paidBooks.map((item) => <Cards key={item.id} item={item} />)
          ) : (
            <div className="col-span-1 md:col-span-3 text-center text-slate-500">
              No paid courses found. Try a different search or check back later.
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default Course;
