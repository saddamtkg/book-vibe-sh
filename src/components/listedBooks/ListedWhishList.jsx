import React, { useContext, useMemo } from 'react';
import { BookContext } from '../../context/BookContext';
import ListedBooksCard from '../UI/ListedBooksCard';

const ListedWhishList = ({ sortingType }) => {
  const { wishlistBooks } = useContext(BookContext);

  const filteredReadList = useMemo(() => {
      if (sortingType === 'pages') {
        return [...wishlistBooks].sort((a, b) => a.totalPages - b.totalPages);
      } else if (sortingType === 'rating') {
        return [...wishlistBooks].sort((a, b) => a.rating - b.rating);
    }
    return [...wishlistBooks];
  }, [sortingType, wishlistBooks]);

  if (wishlistBooks.length === 0) {
    return (
      <div className="h-[50vh] mt-10 rounded-2xl bg-gray-100 flex items-center justify-center">
        <h2 className="font-bold text-3xl">No Whishlist data found</h2>
      </div>
    );
  }
  return (
    <div className="mt-10">
      {filteredReadList.map(readbook => (
        <ListedBooksCard key={readbook.bookId} readbook={readbook} />
      ))}
    </div>
  );
};

export default ListedWhishList;
