import React from "react";
import BackHomeButton from "./BackHomeButton";
import Navbar from "./Navbar";

function Contact() {
  return (
    <div>
      <Navbar />
      <div className="relative pt-24 bg-slate-900">
      <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 py-20">
        <div className="mb-6">
          <BackHomeButton />
        </div>
        <div className="bg-transparent p-6 rounded">
          <h1 className="text-2xl md:text-4xl font-bold text-white">Contact Us</h1>
          <p className="mt-4 text-slate-200">You can reach us at contact@bookstore.example or use the form below.</p>
          <form className="mt-6 max-w-lg">
            <label className="block">
              <span className="text-sm text-slate-200">Name</span>
              <input className="input input-bordered w-full mt-1 bg-slate-800 text-white" />
            </label>
            <label className="block mt-4">
              <span className="text-sm text-slate-200">Message</span>
              <textarea className="textarea textarea-bordered w-full mt-1 bg-slate-800 text-white" rows={6} />
            </label>
            <button className="btn btn-primary mt-4">Send</button>
          </form>
        </div>
      </div>
      </div>
    </div>
  );
}

export default Contact;
