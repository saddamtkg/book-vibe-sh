import React from 'react';
import { use } from 'react';
import BookCard from '../UI/BookCard';

const booksPromise = fetch('/booksData.json').then(res => res.json());

const AllBooks = () => {
  const books = use(booksPromise);
  return (
    <div className="my-12 my-container">
      <h2 className="font-bold text-3xl text-center mb-10">Books</h2>
      <div className="grid grid-cols-3 gap-8">
        {books.map((book) => {
          return <BookCard key={book.bookId} book={book} />;
        })}
      </div>
    </div>
  );
};

export default AllBooks;
