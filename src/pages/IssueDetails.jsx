import React from "react";

const IssueDetails = () => {
  return (
    <div className="max-w-7xl mx-auto my-10">
      <div className=" mx-auto my-10 px-4 md:px-0">
        {/* Title */}
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
          Garbage Overflow at Chawk Bazar
        </h1>

        {/* Meta Info */}
        <div className="text-sm text-gray-500 mb-6">
          <span className="mr-4">
            Category:{" "}
            <span className=" font-medium text-gray-800">Garbage</span>
          </span>
          <span className="mr-4">
            Date: <span className="font-medium text-gray-800">2025-11-09</span>
          </span>
          <span>
            Suggested Fix Budget:{" "}
            <span className="font-medium text-gray-800 ">১৫০০০৳</span>
          </span>
        </div>

        {/* Featured Image */}
        <div className=" overflow-hidden mb-6">
          <img
            src="https://www.bssnews.net/assets/news_photos/2024/08/23/image-205474-1724411818.jpg"
            alt="Garbage Overflow"
            className="max-w-full h-[350px] md:h-[450px] object-cover"
          />
        </div>

        {/* Content */}
        <div className="prose max-w-none text-gray-800 leading-relaxed">
          <p className="mb-4">
            <span className="font-semibold text-gray-900">Location:</span> Chawk
            Bazar, Old Dhaka.
          </p>
          <p className="mb-4">
            Piles of garbage have remained uncollected for several days, causing
            a strong odor and attracting stray animals. This unhygienic
            situation poses serious health risks to the nearby residents and
            shop owners.
          </p>
          <p>
            Local authorities have been notified, and an immediate cleanup is
            recommended to restore the area’s cleanliness and prevent further
            environmental hazards.
          </p>
        </div>

        {/* Action Button */}
        <div className="mt-10">
          {/* Button */}
          <button className="btn mt-4 bg-primary text-white hover:bg-secondary">
            Pay Cleanup Contribution
          </button>
        </div>
      </div>
    </div>
  );
};

export default IssueDetails;
