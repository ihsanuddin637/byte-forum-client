import React from "react";
import HomepageCenter from "./HomepageCenter/HomepageCenter";
import HomepageLeft from "../HomepageLeft/HomepageLeft";
import HomepageRight from "../HomepageRight/HomepageRight";
import Banner from './../Banner/Banner';

const Homepage = () => {
  return (
    <div>
      <Banner></Banner>
      <div className="grid grid-cols-12 gap-5">
        <div className="col-span-3">
          <HomepageLeft></HomepageLeft>
        </div>
        <div className="col-span-6">
          <HomepageCenter></HomepageCenter>
        </div>
        <div className="col-span-3">
          <HomepageRight></HomepageRight>
        </div>
      </div>
    </div>
  );
};

export default Homepage;
