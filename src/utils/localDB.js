const getAllReadListFromLocalDB = () => {
  const allReadList = localStorage.getItem('readList');

  if (allReadList) return JSON.parse(allReadList);
  return [];
};

const addReadListToLocalDB = book => {
  const allBooks = getAllReadListFromLocalDB();
  const isAlreadyExist = allBooks.find(bk => bk.bookId === book.bookId);

  if (!isAlreadyExist) {
    allBooks.push(book);
    localStorage.setItem('readList', JSON.stringify(allBooks));
  }
};

const getAllWhishListFromLocalDB = () => {
  const allwhishList = localStorage.getItem('whishlist');

  if (allwhishList) return JSON.parse(allwhishList);
  return [];
};

const addWhishListToLocalDB = book => {
  const allBooks = getAllWhishListFromLocalDB();
  const isAllreadyExist = allBooks.find(bk => bk.bookId === book.bookId);

  if (!isAllreadyExist) {
    allBooks.push(book);
    localStorage.setItem('whishlist', JSON.stringify(allBooks));
  }
};

const removeWhishListFromLocalDB = bookId => {
  const allBooks = getAllWhishListFromLocalDB();
  const filteredBooks = allBooks.filter(bk => bk.bookId !== bookId);
  localStorage.setItem('whishlist', JSON.stringify(filteredBooks));
};

export {
  getAllReadListFromLocalDB,
  addReadListToLocalDB,
  getAllWhishListFromLocalDB,
  addWhishListToLocalDB,
  removeWhishListFromLocalDB,
};
