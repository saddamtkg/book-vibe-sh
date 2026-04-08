import React, { useContext } from 'react';
import { Link, Navigate, useLoaderData, useParams } from 'react-router';
import { BookContext } from '../../context/BookContext';

const BookDetails = () => {
  const { handleMarkAsRead, handleAddToWishlist } = useContext(BookContext);
  const { id, slug } = useParams();

  const books = useLoaderData();

  const expectedBook = books.find(book => book.bookId === Number(id));

  if (!expectedBook) {
    return (
      <div className="my-container my-12">
        <h2 className="text-2xl font-bold">Book not found</h2>
        <p className="mt-2">Invalid book URL or data not loaded yet.</p>
      </div>
    );
  }

  const correctSlug = expectedBook.bookName
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-');
  if (slug !== correctSlug) {
    return (
      <Navigate to={`/book/${expectedBook.bookId}/${correctSlug}`} replace />
    );
  }

  const slugify = name => name.toLowerCase().trim().replace(/\s+/g, '_');

  const currentIndex = books.findIndex(book => book.bookId === Number(id));

  const prevBook = currentIndex > 0 ? books[currentIndex - 1] : null;
  const nextBook =
    currentIndex >= 0 && currentIndex < books.length - 1
      ? books[currentIndex + 1]
      : null;

  const {
    image,
    bookName,
    author,
    category,
    review,
    tags,
    totalPages,
    publisher,
    yearOfPublishing,
    rating,
  } = expectedBook;

  return (
    <div>
      <div className="my-container my-12 grid grid-cols-2 gap-12">
        <div className="bg-base-200 p-20 rounded-2xl">
          <img
            className="max-w-full w-105 h-auto object-cover rounded-sm"
            src={image}
            alt=""
          />
        </div>
        <div>
          <h2 className="text-[40px] c-text-color font-bold mb-4">
            {bookName}
          </h2>
          <p className="text-xl font-medium c-text-color">{author}</p>
          <p className="my-6 py-4 border-t border-b border-[#13131315] text-xl font-medium c-text-color">
            {category}
          </p>
          <p className="c-text-16 c-text-color">
            <strong>Review:</strong> {review}
          </p>
          <div className="flex gap-3 my-6 pb-6 border-b border-[#13131315] items-center">
            <strong>Tags:</strong>
            {tags.map((tag, index) => (
              <span
                key={index}
                className="badge border border-green-400 text-green-500"
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="space-y-3">
            <div className="flex gap-12">
              <p className="min-w-35">Number of Pages:</p>
              <span className="font-bold">{totalPages}</span>
            </div>
            <div className="flex gap-12">
              <p className="min-w-35">Publisher:</p>
              <span className="font-bold">{publisher}</span>
            </div>
            <div className="flex gap-12">
              <p className="min-w-35">Year of Publishing:</p>
              <span className="font-bold">{yearOfPublishing}</span>
            </div>
            <div className="flex gap-12">
              <p className="min-w-35">Rating:</p>
              <span className="font-bold">{rating}</span>
            </div>
          </div>
          <div className="space-x-4 mt-8 ">
            <button
              onClick={() => handleMarkAsRead(expectedBook)}
              className="btn "
            >
              Mark as Read
            </button>
            <button
              onClick={() => handleAddToWishlist(expectedBook)}
              className="btn btn-accent text-base-100 font-semibold"
            >
              Add to Wishlist
            </button>
          </div>
        </div>
      </div>
      <div className='my-container my-12 '>
        <div className="flex flex-wrap justify-between gap-3 mt-8">
          {prevBook ? (
            <Link
              to={`/book/${prevBook.bookId}/${slugify(prevBook.bookName)}`}
              className="btn btn-outline"
            >
              ← Previous
            </Link>
          ) : (
            <button
              type="button"
              className="btn btn-outline btn-disabled"
              disabled
            >
              ← Previous
            </button>
          )}
          {nextBook ? (
            <Link
              to={`/book/${nextBook.bookId}/${slugify(nextBook.bookName)}`}
              className="btn btn-outline"
            >
              Next →
            </Link>
          ) : (
            <button
              type="button"
              className="btn btn-outline btn-disabled"
              disabled
            >
              Next →
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
