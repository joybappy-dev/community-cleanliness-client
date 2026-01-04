import React from "react";
import { PiPottedPlantDuotone } from "react-icons/pi";
import { Link } from "react-router";

const Logo = () => {
  return (
    <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
      <PiPottedPlantDuotone size={32} className="text-primary" />
      <h2 className="text-xl md:text-2xl font-bold text-base-content">
        Green<span className="text-primary">City</span>
      </h2>
    </Link>
  );
};

export default Logo;