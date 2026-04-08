import React from 'react';
import { Link } from 'react-router';

const ErrorPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        {/* Big 404 */}
        <h1 className="text-[140px] md:text-[180px] font-bold text-gray-900 leading-none tracking-tighter">
          404
        </h1>

        {/* Message */}
        <h2 className="text-3xl font-semibold text-gray-800 mt-2 mb-3">
          Page Not Found
        </h2>

        <p className="text-gray-600 text-lg mb-10">
          Sorry, the page you're looking for doesn't exist or has been moved.
        </p>

        {/* Button */}
        <Link
          to="/"
          className="inline-flex items-center gap-3 bg-black hover:bg-gray-800 text-white font-medium text-lg px-8 py-4 rounded-2xl transition-all duration-300 hover:scale-105 active:scale-95"
        >
          ← Back to Homepage
        </Link>
      </div>
    </div>
  );
};

export default ErrorPage;
