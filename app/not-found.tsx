"use client";

import Link from "next/link";

const NotFound = () => {
  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-400 to-purple-500 flex flex-col items-center justify-center">
      <div className="text-center">
        <h1 className="text-6xl md:text-8xl font-extrabold text-white mb-4">404</h1>
        <p className="text-2xl md:text-3xl text-gray-200 mb-8">
          Oops! The page you are looking for does not exist.
        </p>
        <Link
          href="/"
          className="bg-white text-blue-500 hover:bg-blue-100 hover:text-blue-700 font-bold py-3 px-6 rounded-full shadow-lg transition duration-300 ease-in-out"
        >
          Go back to homepage
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
