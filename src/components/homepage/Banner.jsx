import React from 'react';
import bannerimg from '../../assets/banner.jpg';

const Banner = () => {
  return (
    <div className="hero my-container p-20 my-15 rounded-2xl bg-base-200 min-h-[70vh]">
      <div className="hero-content flex-col lg:flex-row-reverse justify-between w-full">
        <img src={bannerimg} className="max-w-full w-1/2 bg-base-200 rounded-lg shadow-2xl" />
        <div className='w-1/2'>
          <h1 className="text-5xl c-text-color font-bold">
            Books to freshen up <br /> your bookshelf
          </h1>
          <button className="btn mt-8 btn-success">View The List</button>
        </div>
      </div>
    </div>
  );
};

export default Banner;
