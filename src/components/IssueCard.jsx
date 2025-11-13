import React from "react";
import { Link } from "react-router";

const IssueCard = ({ issue }) => {
  const { title, image, description, category, date, location, amount, _id } =
    issue;

  return (
    <div>
      <div className="card bg-base-300 border-gray-200 shadow-sm flex flex-col h-full hover:shadow-md transition-shadow duration-300">
        {/* Image */}
        <figure className="h-56 w-full overflow-hidden rounded-t-xl">
          <img src={image} alt={title} className="w-full h-full object-cover" />
        </figure>

        {/* Content */}
        <div className="card-body flex flex-col grow p-5">
          <h2 className="text-lg font-semibold leading-tight">
            {title}
          </h2>

          <p className="text-sm text-white-600 mt-2 line-clamp-3 grow">
            {description}
          </p>

          {/* Meta Info */}
          <div className="mt-4 text-sm text-white-700">
            <span className="px-2 py-0.5 border border-gray-300  rounded-md ">
              {category}
            </span>{" "}
            <br />
            <br />
            <div className="flex flex-wrap gap-2">
              <span className="px-2 py-0.5 border border-gray-300 rounded-md ">
                {location}
              </span>
              <span className="px-2 py-0.5 border border-gray-300 rounded-md ">
                {date}
              </span>
              <span className="px-2 py-0.5 border border-gray-300 rounded-md">
                {amount}
              </span>
            </div>
          </div>

          <Link to={`/issue-details/${_id}`}>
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

export default IssueCard;
