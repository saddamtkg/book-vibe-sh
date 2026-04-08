import React, { useState } from "react";
import { Tab, TabList, TabPanel, Tabs } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import ListedReadList from "../../components/listedBooks/ListedReadList";
import ListedWhishList from "../../components/listedBooks/ListedWhishList";

const Books = () => {
  const [sortingType, setSortingType] = useState("");

  console.log(sortingType);

  return (
    <div className="my-container my-10">
      <div className="bg-gray-200 mb-8 p-8 rounded-2xl flex items-center justify-center">
        <h1 className="font-bold text-3xl c-text-color">Books</h1>
      </div>
      <div className="flex items-center justify-center mb-14">
        <div className="dropdown dropdown-start">
          <div tabIndex={0} role="button" className="btn m-1">
            Click {sortingType} ⬇️
          </div>
          <ul
            tabIndex="-1"
            className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm"
          >
            <li onClick={() => setSortingType("pages")}>
              <a>Pages</a>
            </li>
            <li onClick={() => setSortingType("rating")}>
              <a>Rating</a>
            </li>
          </ul>
        </div>
      </div>
      <div>
        <Tabs>
          <TabList>
            <Tab>Read Books</Tab>
            <Tab>Wishlist Books</Tab>
          </TabList>

          <div className="min-h-[50vh] max-h-[70vh] overflow-y-auto overflow-x-hidden">
            <TabPanel>
              <ListedReadList sortingType={sortingType} />
            </TabPanel>
            <TabPanel>
              <ListedWhishList sortingType={sortingType} />
            </TabPanel>
          </div>
        </Tabs>
      </div>
    </div>
  );
};

export default Books;
