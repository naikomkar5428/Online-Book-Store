import React from "react";
import BackHomeButton from "./BackHomeButton";
import Navbar from "./Navbar";

function About() {
  return (
    <div>
      <Navbar />
      <div className="relative pt-24 bg-slate-900">
        <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 py-20">
        <div className="mb-6">
          <BackHomeButton />
        </div>
        <h1 className="text-3xl md:text-5xl font-bold text-white">About bookStore</h1>
        <p className="mt-4 text-lg text-slate-200">
          bookStore is a learning platform that combines high-quality books and
          practical short courses. We help beginners and professionals grow their
          skills across design, development, business, and more.
        </p>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-slate-200">
          <div>
            <h2 className="text-xl font-semibold text-white">Our Mission</h2>
            <p className="mt-2">Make learning accessible, practical, and affordable for everyone.</p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white">What we offer</h2>
            <ul className="mt-2 list-disc list-inside">
              <li>Curated book recommendations</li>
              <li>Short, hands-on courses</li>
              <li>Real-world examples and projects</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white">Contact</h2>
            <p className="mt-2">Email: support@bookstore.example</p>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}

export default About;
