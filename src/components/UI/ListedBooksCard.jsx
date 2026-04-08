import React from "react";
import { FiUsers } from "react-icons/fi";
import { IoLocationOutline } from "react-icons/io5";
import { MdOutlineContactPage } from "react-icons/md";
import { Link } from "react-router";

const ListedBooksCard = ({ readbook }) => {
  const slug = readbook.bookName.toLowerCase().trim().replace(/\s+/g, "-");
  return (
    <div className="border rounded-2xl border-[#13131315] p-6 flex gap-6">
      <div className="w-[30%] flex items-center justify-center bg-gray-200 rounded-2xl overflow-hidden p-6">
        <img
          className="max-w-full w-40 h-55 object-cover rounded-sm"
          src={readbook.image}
          alt={readbook.bookName}
        />
      </div>
      <div className="flex flex-col w-[68%]">
        <div className="space-y-3 w-fit flex-1">
          <h2 className="text-2xl font-bold c-text-color">
            {readbook.bookName}
          </h2>
          <p className="c-text-16 font-medium">By : {readbook.author}</p>
          <div className="content-wrap">
            <div className="flex items-center gap-3 justify-between w-full">
              <strong>Tag</strong>
              <div className="flex items-center c-text-14 gap-2">
                {readbook.tags.map((tag, index) => {
                  return (
                    <span
                      key={index}
                      className="py-1.25 px-3 text-[#23BE0A] rounded-full bg-[#22be0a0e]"
                    >
                      #{tag}
                    </span>
                  );
                })}
              </div>
              <p className="ml-10 flex items-center gap-2 c-text-16 c-text-color font-light">
                <IoLocationOutline size={20} />
                <span>Year of Publishing: {readbook.yearOfPublishing}</span>
              </p>
            </div>
            <div className="flex gap-3 items-center mt-4">
              <span className="flex items-center gap-2 c-text-16">
                <FiUsers size={20} />
                Publisher: {readbook.publisher}
              </span>
              <span className="flex items-center gap-2 c-text-16">
                <MdOutlineContactPage size={20} />
                Page {readbook.totalPages}
              </span>
            </div>
          </div>
        </div>
        <div className="border border-gray-200 my-4"></div>
        <div className="flex items-center gap-4 mt-4 c-text-16 font-medium">
          <div className="py-1.25 px-3 text-[#328EFF] rounded-full bg-[#328eff28]">
            Category: {readbook.category}
          </div>
          <div className="py-1.25 px-3 text-[#FFAC33] rounded-full bg-[#ffad332a]">
            Rating: {readbook.rating}
          </div>
          <Link
            to={`/book/${readbook.bookId}/${slug}`}
            className="ml-5 btn btn-success rounded-full text-base-100"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ListedBooksCard;
