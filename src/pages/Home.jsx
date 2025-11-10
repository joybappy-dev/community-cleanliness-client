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

const Home = () => {
  return (
    <div className="max-w-7xl mx-auto mb-10">
      <h2 className="text-3xl md:text-4xl font-bold text-primary text-center my-10">
        Join <br /> The <span className="text-secondary">Clean Movement</span>
      </h2>
      <div className=" carousel w-full max-h-[300px] md:max-h-[500px] rounded-xl">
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
    </div>
  );
};

export default Home;
