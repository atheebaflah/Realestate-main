import React from "react";

const Contact = () => {
  return (
    <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-20">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-4xl font-extrabold mb-5">
          Let’s Help You Find the Perfect Place
        </h2>
        <p className="text-lg text-blue-100 mb-10 max-w-2xl mx-auto">
          Whether you’re buying, selling, or renting, our team is here to guide
          you every step of the way.
        </p>

        <button className="bg-white text-blue-700 px-10 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
          Get in Touch
        </button>
      </div>
    </section>
  );
};

export default Contact;
