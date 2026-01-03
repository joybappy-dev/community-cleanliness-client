import React from "react";
import { ClockLoader, PacmanLoader, RingLoader } from "react-spinners";

const LoadingSpinner = ({ size }) => {
  return (
    <div>
      <RingLoader
        size={size}
        color="#16a34a"
        aria-label="Loading Spinner"
        data-testid="loader"
      />
    </div>
  );
};

export default LoadingSpinner;
