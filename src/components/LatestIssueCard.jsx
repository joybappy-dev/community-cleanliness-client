import React from "react";
import { Link } from "react-router";
import { MdLocationOn, MdCalendarToday, MdCategory } from "react-icons/md";

const LatestIssueCard = ({ issue }) => {
  const {
    title,
    description = "No description",
    category,
    location,
    thumbnail,
    postedAt,
    _id,
    status = "pending",
  } = issue;

  // Format date
  const date = new Date(postedAt).toLocaleDateString("en-GB");

  // Status color mapping
  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "resolved":
      case "ended":
        return "badge-success";
      case "in progress":
      case "on going":
        return "badge-warning";
      case "pending":
        return "badge-error";
      default:
        return "badge-info";
    }
  };

  // Capitalize status for display
  const displayStatus = status.charAt(0).toUpperCase() + status.slice(1);

  return (
    <div className="card bg-base-200 shadow-sm hover:shadow-xl transition-shadow duration-300 h-full flex flex-col rounded-sm border border-base-300">
      {/* Image */}
      <figure className="h-48 w-full overflow-hidden rounded-t-lg relative">
        <img
          src={thumbnail || "https://via.placeholder.com/400x200?text=No+Image"}
          alt={title}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
        {status && (
          <div className="absolute top-3 right-3">
            <span
              className={`badge ${getStatusColor(status)} text-white font-semibold`}
            >
              {displayStatus}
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
          {description}
        </p>

        {/* Meta Info */}
        <div className="mt-4 space-y-2">
          {/* Category */}
          <div className="flex items-center gap-2 text-sm">
            <MdCategory className="text-primary" size={16} />
            <span className="badge badge-primary badge-outline">{category}</span>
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

        {/* View Details Button */}
        <Link to={`/issue-details/${_id}`} className="mt-4">
          <button className="btn btn-primary w-full rounded-sm">View Details</button>
        </Link>
      </div>
    </div>
  );
};

export default LatestIssueCard;
