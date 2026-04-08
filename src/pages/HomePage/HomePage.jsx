import React, { Suspense } from "react";
import AllBooks from "../../components/homepage/AllBooks";
import Banner from "../../components/homepage/Banner";

const HomePage = () => {
  return (
    <>
      <Banner />

      <Suspense
        fallback={
          <>
            <span className="loading loading-bars loading-xs"></span>
            <span className="loading loading-bars loading-sm"></span>
            <span className="loading loading-bars loading-md"></span>
            <span className="loading loading-bars loading-lg"></span>
            <span className="loading loading-bars loading-xl"></span>
          </>
        }
      >
        <AllBooks />
      </Suspense>
    </>
  );
};

export default HomePage;
