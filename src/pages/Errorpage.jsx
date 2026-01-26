import React from "react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router";

const Errorpage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex justify-center items-center">
      {/* <Navbar></Navbar> */}

      <section className="relative bg-base-200 overflow-hidden flex items-center justify-center py-16 ">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 text-primary/5 animate-pulse">
            <svg className="w-32 h-32" fill="currentColor" viewBox="0 0 24 24">
              <path d="M21 11.5C21 16.75 16.75 21 11.5 21C6.25 21 2 16.75 2 11.5C2 6.25 6.25 2 11.5 2C16.75 2 21 6.25 21 11.5ZM10 18L17 14L10 10V18Z" />
            </svg>
          </div>
          <div
            className="absolute bottom-32 right-20 text-success/5 animate-pulse"
            style={{ animationDelay: "0.5s" }}
          >
            <svg className="w-28 h-28" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17,8C8,10 5.9,16.17 3.82,21.34L5.71,22L6.66,19.7C7.14,19.87 7.64,20 8,20C19,20 22,3 22,3C21,5 14,5.25 9,6.25C4,7.25 2,11.5 2,13.5C2,15.5 3.75,17.25 3.75,17.25C7,8 17,8 17,8Z" />
            </svg>
          </div>
          <div
            className="absolute top-1/2 right-10 text-info/5 animate-pulse"
            style={{ animationDelay: "1s" }}
          >
            <svg className="w-20 h-20" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12,2.69L17.1,8.54C17.1,8.54 17.93,11.45 17.97,11.64C17.97,11.64 18.06,12.36 17.97,12.64C17.68,13.43 16.67,15.09 16.67,15.09C16.67,15.09 15.24,17.15 14.94,17.45C14.84,17.55 14.33,18.06 14.23,18.16C13.23,19.07 11.81,20.29 11.71,20.39C11.61,20.49 11.46,20.5 11.36,20.5C11.26,20.5 11.11,20.49 11.01,20.39C10.91,20.29 9.49,19.07 8.49,18.16C8.39,18.06 7.88,17.55 7.78,17.45C7.48,17.15 6.05,15.09 6.05,15.09C6.05,15.09 5.04,13.43 4.75,12.64C4.66,12.36 4.75,11.64 4.75,11.64C4.79,11.45 5.62,8.54 5.62,8.54L10.72,2.69C11.08,2.31 11.64,2 12,2C12.36,2 12.92,2.31 13.28,2.69L12,2.69Z" />
            </svg>
          </div>
          <div
            className="absolute bottom-20 left-1/4 text-primary/5 animate-pulse"
            style={{ animationDelay: "1.5s" }}
          >
            <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24">
              <path d="M21 11.5C21 16.75 16.75 21 11.5 21C6.25 21 2 16.75 2 11.5C2 6.25 6.25 2 11.5 2C16.75 2 21 6.25 21 11.5ZM10 18L17 14L10 10V18Z" />
            </svg>
          </div>
        </div>

        {/* Main Content */}
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          {/* 404 Illustration with Glow Effect */}
          <div className="relative mb-8">
            {/* Glow effect */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-64 h-64 md:w-96 md:h-96 bg-primary/20 rounded-full blur-3xl animate-pulse"></div>
            </div>

            {/* 404 Text */}
            <div className="relative">
              <h1 className="text-[120px] md:text-[180px] lg:text-[220px] font-bold leading-none text-transparent bg-clip-text bg-gradient-to-b from-primary to-primary/30 select-none">
                404
              </h1>
            </div>
          </div>

          {/* Error Message */}
          <div className="space-y-4 mb-10">
            <h2 className="text-3xl md:text-5xl font-bold">PAGE NOT FOUND</h2>
            <p className="text-lg md:text-xl text-base-content/70 max-w-2xl mx-auto">
              The page you're looking for doesn't exist or has been moved.
            </p>
          </div>

          {/* Action Button */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={() => navigate(-1)}
              type="submit"
              className="btn btn-primary rounded-sm text-lg"
            >
              Go Back
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Errorpage;
