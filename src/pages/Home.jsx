import React from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

// import required modules
import { Autoplay, Pagination } from "swiper/modules";

import waterlogging from "../assets/jashore_waterlogging.jpg";
import garbage from "../assets/waste-excavator-bangladesh.jpg";
import cleaning from "../assets/cleaning.jpg";
import LatestIssueCards from "../components/LatestIssueCards";
import ReportByCategory from "../components/ReportByCategory";

const Home = () => {
  return (
    <div className="max-w-7xl mx-auto mb-10 p-2">
      <h2 className="text-3xl md:text-4xl font-bold text-primary text-center my-10">
        Join <br /> The <span className="text-secondary">Clean Movement</span>
      </h2>
      {/* Swiper Carousel */}
      <div className=" carousel w-full max-h-[300px] md:max-h-[500px] rounded-">
        <Swiper
          autoplay={{ delay: 3000 }}
          loop={true}
          pagination={{
            dynamicBullets: true,
          }}
          modules={[Pagination, Autoplay]}
          className="mySwiper"
        >
          <SwiperSlide>
            <img
              className="w-full h-full object-cover"
              src={waterlogging}
              alt=""
            />
          </SwiperSlide>
          <SwiperSlide>
            <img className="w-full h-full object-cover" src={cleaning} alt="" />
          </SwiperSlide>

          <SwiperSlide>
            <img className="w-full h-full object-cover" src={garbage} alt="" />
          </SwiperSlide>
        </Swiper>
      </div>

      {/* REPORT BY CATEGORY */}
      <section className="report-category bg-base-200 mt-32 md:p-10 pt-5 rounded-xl">
        <h2 className="text-3xl md:text-4xl font-bold text-primary text-center mb-10">
          Report By <span className="text-secondary">Category</span>
        </h2>
        <ReportByCategory></ReportByCategory>
      </section>

      {/* LATEST ISSUES */}
      <section className="latest-issues mt-32 ">
        <h2 className="text-3xl md:text-4xl font-bold text-primary text-center mb-10 md:mb-20">
          Recent <span className="text-secondary">Complaints</span>
        </h2>
        <LatestIssueCards></LatestIssueCards>
      </section>
    </div>
  );
};

export default Home;
