import React from "react";

const Button = ({ children, className = "" }) => {
  return (
    <div
      className={`btn btn-outline btn-primary hover:bg-primary transition-colors duration-200 rounded-sm ${className}`}
    >
      {children}
    </div>
  );
};

export default Button;
