import { useCallback, useMemo, useState } from "react";
import { Bounce, toast } from "react-toastify";
import {
  addReadListToLocalDB,
  addWhishListToLocalDB,
  getAllReadListFromLocalDB,
  getAllWhishListFromLocalDB,
  removeWhishListFromLocalDB,
} from "../utils/localDB";
import { BookContext } from "./BookContext";

const BookProvider = ({ children }) => {

  



  const [storedBooks, setStoredBooks] = useState(() =>
    getAllReadListFromLocalDB(),
  );
  const [wishlistBooks, setWishlistBooks] = useState(() =>
    getAllWhishListFromLocalDB(),
  );

  const handleAddToWishlist = useCallback(
    (currentBook) => {
      const isInReadList = storedBooks.some(
        (book) => book.bookId === currentBook.bookId,
      );
      if (isInReadList) {
        toast.error("Already in read list", {
          position: "top-right",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "light",
          transition: Bounce,
        });
        return;
      }

      const isInWishlist = wishlistBooks.some(
        (book) => book.bookId === currentBook.bookId,
      );
      if (isInWishlist) {
        toast.error("This book already added", {
          position: "top-right",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "light",
          transition: Bounce,
        });
        return;
      }

      addWhishListToLocalDB(currentBook);
      setWishlistBooks((prev) => [...prev, currentBook]);

      toast.success("Book added to wishlist successfully", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        transition: Bounce,
      });
    },
    [storedBooks, wishlistBooks],
  );

  const handleMarkAsRead = useCallback(
    (currentBook) => {
      const isInReadList = storedBooks.some(
        (book) => book.bookId === currentBook.bookId,
      );

      if (isInReadList) {
        toast.error("This book already added", {
          position: "top-right",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "light",
          transition: Bounce,
        });
        return;
      }

      addReadListToLocalDB(currentBook);
      setStoredBooks((prev) => [...prev, currentBook]);

      // যদি wishlist এ থাকে, read এ গেলে wishlist থেকে remove
      setWishlistBooks((prev) =>
        prev.filter((book) => book.bookId !== currentBook.bookId),
      );
      removeWhishListFromLocalDB(currentBook.bookId);

      toast.success("Book added successfully", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        transition: Bounce,
      });
    },
    [storedBooks],
  );

  const data = useMemo(
    () => ({
      storedBooks,
      setStoredBooks,
      handleMarkAsRead,
      wishlistBooks,
      setWishlistBooks,
      handleAddToWishlist,
    }),
    [storedBooks, wishlistBooks, handleMarkAsRead, handleAddToWishlist],
  );

  return <BookContext.Provider value={data}>{children}</BookContext.Provider>;
};

export default BookProvider;
