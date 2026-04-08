import React from 'react';
import { FaRegStar } from 'react-icons/fa';
import { Link } from 'react-router';

const BookCard = ({ book }) => {
  const slug = book.bookName.toLowerCase().trim().replace(/\s+/g, "-");
  return (
    <Link
      to={`/book/${book.bookId}/${slug}`}
      className="border rounded-2xl border-[#13131315] p-6 flex flex-col"
    >
      <div className="bg-base-200 py-8 px-20 rounded-2xl mb-6">
        <img
          className="max-w-full w-35 h-50 rounded-sm object-cover"
          src={book.image}
          alt=""
        />
      </div>
      <div className="flex-1">
        <div className="flex gap-3 mb-4 items-center">
          {book.tags.map((tag) => (
            <span key={`${book.bookId}-${tag}`} className="badge badge-success">
              {tag}
            </span>
          ))}
        </div>
        <h2 className="text-2xl font-bold mb-4 c-text-color">
          {book.bookName}
        </h2>
        <p className="c-text-16 font-medium">{book.author}</p>
      </div>
      <div className="border-t-2 border-dashed border-gray-200 my-4"></div>
      <div className="flex justify-between items-center font-semibold c-text-16">
        <span>{book.category}</span>
        <div className="flex gap-2 items-center">
          {book.rating}
          <FaRegStar />
        </div>
      </div>
    </Link>
  );
};

export default BookCard;
