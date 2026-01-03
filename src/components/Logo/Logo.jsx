import React from "react";
import { PiPottedPlantDuotone } from "react-icons/pi";
import { Link } from "react-router";

const Logo = () => {
  return (
    <>
      {" "}
      {/* Logo */}
      <Link to="/">
        <h2 className="text-xl md:text-2xl font-semibold flex justify-center flex-col items-center">
          <span className="">
            <PiPottedPlantDuotone size={30} />
          </span>

          <span>GreenCity</span>
        </h2>
      </Link>
    </>
  );
};

export default Logo;
