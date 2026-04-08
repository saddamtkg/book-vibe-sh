import React, { useContext } from 'react';
import { BookContext } from '../../context/BookContext';
import ListedBooksCard from '../UI/ListedBooksCard';

const ListedReadList = ({ sortingType }) => {
  const { storedBooks } = useContext(BookContext);

  let filteredReadList = [...storedBooks];

  if (sortingType === 'pages') {
    filteredReadList.sort((a, b) => a.totalPages - b.totalPages);
  } else if (sortingType === 'rating') {
    filteredReadList.sort((a, b) => a.rating - b.rating);
  }


  if (storedBooks.length === 0) {
    return (
      <div className="h-[50vh] mt-10 rounded-2xl bg-gray-100 flex items-center justify-center">
        <h2 className="font-bold text-3xl">No Readlist data found</h2>
      </div>
    );
  }

  return (
    <div className="mt-10 space-y-3.5">
      {filteredReadList.map(readbook => (
        <ListedBooksCard key={readbook.bookId} readbook={readbook} />
      ))}
    </div>
  );
};

export default ListedReadList;
