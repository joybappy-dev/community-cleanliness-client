import React from "react";
import { Link } from "react-router";

const LatestIssueCard = ({ issue }) => {
  const { description, location, title, category, date } = issue;
  return (
    <div>
      <div className="card  border border-gray-200 shadow-sm flex flex-col h-full bg-white hover:shadow-md transition-shadow duration-300">
        {/* Image */}
        <figure className="h-56 w-full overflow-hidden rounded-t-xl">
          <img
            src="https://cosmosgroup.sgp1.digitaloceanspaces.com/news/LHEpXHYzJ8fccKgAyyEcfc3tkOW2fxlW6QNOfPmf.jpeg"
            alt={title}
            className="w-full h-full object-cover"
          />
        </figure>

        {/* Content */}
        <div className="card-body flex flex-col grow p-5">
          <h2 className="text-lg font-semibold text-gray-800 leading-tight">
            {title}
          </h2>

          <p className="text-sm text-gray-600 mt-2 line-clamp-3 grow">
            {description}
          </p>

          {/* Meta Info */}
          <div className="mt-4 text-sm text-gray-700">
            <span className="px-2 py-0.5 border border-gray-300  rounded-md bg-gray-200">
              {category}
            </span>{" "}
            <br />
            <br />
            <div className="flex flex-wrap gap-2">
              <span className="px-2 py-0.5 border border-gray-300 rounded-md bg-gray-50">
                {location}
              </span>
              <span className="px-2 py-0.5 border border-gray-300 rounded-md bg-gray-50">
                {date}
              </span>
            </div>
          </div>

          <Link to="/issue-details">
            {/* Button */}
            <button className="btn mt-4 bg-primary text-white hover:bg-secondary w-full">
              See Details
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LatestIssueCard;

// sults: 1-10 of 10
// _id
// 6911fcdf6ce7737232652fa9
// title
// "Severe Waterlogging near Farmgate overpass"
// category
// "Drainage"
// location
// "Farmgate, Dhaka"
// description
// "After a light rain, the main road becomes inaccessible due to standing…"
// image
// "https://example.com/images/waterlog_farmgate.jpg"
// amount
// 5000
// email
// "report_user1@mail.com"
// date
// "2025-11-01"
