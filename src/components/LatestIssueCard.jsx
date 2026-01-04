import React from "react";
import { Link } from "react-router";
import { MdLocationOn, MdCalendarToday, MdCategory } from "react-icons/md";
import Button from "./Button/Button";

const LatestIssueCard = ({ issue }) => {
  const { description, location, title, category, date, image, _id, status } =
    issue;

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "resolved":
        return "badge-success";
      case "in progress":
        return "badge-warning";
      case "pending":
        return "badge-error";
      default:
        return "badge-info";
    }
  };

  return (
    <div className="card bg-base-200 shadow-sm hover:shadow-xl transition-shadow duration-300 h-full flex flex-col rounded-sm border border-base-300">
      {/* Image */}
      <figure className="h-48 w-full overflow-hidden rounded-t-lg relative">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
        {status && (
          <div className="absolute top-3 right-3">
            <span
              className={`badge ${getStatusColor(
                status
              )} text-white font-semibold`}
            >
              {status}
            </span>
          </div>
        )}
      </figure>

      {/* Content */}
      <div className="card-body p-5 flex flex-col flex-grow">
        {/* Title */}
        <h2 className="card-title text-lg font-bold text-base-content line-clamp-2">
          {title}
        </h2>

        {/* Description */}
        <p className="text-sm text-base-content/70 mt-2 line-clamp-3 flex-grow">
          {description || "ldfjlsdfjlsadjflsdjlds"}
        </p>

        {/* Meta Info */}
        <div className="mt-4 space-y-2">
          {/* Category */}
          <div className="flex items-center gap-2 text-sm">
            <MdCategory className="text-primary" size={16} />
            <span className="badge badge-primary badge-outline">
              {category}
            </span>
          </div>

          {/* Location & Date */}
          <div className="flex flex-wrap gap-3 text-sm text-base-content/70">
            <div className="flex items-center gap-1">
              <MdLocationOn className="text-secondary" size={16} />
              <span className="truncate max-w-[120px]">{location}</span>
            </div>
            <div className="flex items-center gap-1">
              <MdCalendarToday className="text-info" size={14} />
              <span>{date}</span>
            </div>
          </div>
        </div>

        {/* Button */}
        <Link to={`/issue-details/${_id}`} className="mt-4">
          <button className="btn btn-primary w-full rounded-sm">
            View Details
          </button>
        </Link>
      </div>
    </div>
  );
};

export default LatestIssueCard;
