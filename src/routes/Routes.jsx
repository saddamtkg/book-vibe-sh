import { createBrowserRouter } from 'react-router';
import MainLayout from '../layout/MainLayout';
import HomePage from '../pages/HomePage/HomePage';
import Books from '../pages/Books/Books';
import ErrorPage from '../pages/ErronPage/ErrorPage';
import BookDetails from '../pages/bookDetails/BookDetails';
import PageToRead from '../pages/pageToRead/PageToRead';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        index: true,
        Component: HomePage,
      },
      {
        path: '/books',
        Component: Books,
      },
      {
        path: '/book/:id/:slug',
        Component: BookDetails,
        loader: () => fetch('/booksData.json'),
      },
      {
        path: '/page-to-read',
        Component: PageToRead,
      },
    ],
    errorElement: <ErrorPage />,
  },
]);
