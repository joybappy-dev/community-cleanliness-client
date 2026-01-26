import React, { useEffect, useState } from "react";
import LatestIssueCard from "../components/LatestIssueCard";
import LoadingSpinner from "../components/LoadingSpinner/LoadingSpinner";

const All_Issue = () => {
  const [allIssues, setAllIssues] = useState([]);
  const [loadingAllIssues, setLoadingAllIssues] = useState(true);
  const [searchText, setSearchText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [selectedStatus, setSelectedStatus] = useState("All Status");
  const [page, setPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const size = 8;

  // Fetch data from API
  useEffect(() => {
    setLoadingAllIssues(true);
    fetch(
      `https://community-cleanliness-server-gold.vercel.app/all-issues?page=${page}&size=${size}&search=${searchText}`
    )
      .then((res) => res.json())
      .then((data) => {
        setAllIssues(data.result || []);
        setTotalCount(data.totalCount || 0);
        setLoadingAllIssues(false);
      })
      .catch((err) => {
        console.error(err);
        setLoadingAllIssues(false);
      });
  }, [page, searchText]);

  // Filter issues by category and status
  const displayIssues = allIssues.filter((issue) => {
    const matchesCategory =
      selectedCategory === "All Categories" ||
      issue.category?.toLowerCase() === selectedCategory.toLowerCase();

    const matchesStatus =
      selectedStatus === "All Status" ||
      issue.status?.toLowerCase() === selectedStatus.toLowerCase();

    return matchesCategory && matchesStatus;
  });

  const totalPages = Math.ceil(totalCount / size);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8 text-center">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">
          All <span className="text-primary">Issues</span>
        </h1>
        <p className="text-base-content/70">
          Browse and search through {totalCount} reported issues
        </p>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col lg:flex-row justify-between items-center mb-8 gap-4 bg-base-100 p-4 rounded-sm border border-base-300">
        {/* Search */}
        <div className="w-full lg:flex-1">
          <label className="input rounded-sm border border-base-300 bg-base-100 flex items-center gap-3 focus-within:outline-none focus-within:border-primary focus-within:ring-0">
            <svg
              className="h-[1em] opacity-50"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
            >
              <g
                strokeLinejoin="round"
                strokeLinecap="round"
                strokeWidth="2.5"
                fill="none"
                stroke="currentColor"
              >
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.3-4.3"></path>
              </g>
            </svg>
            <input
              type="search"
              placeholder="Search by title..."
              className="grow"
              value={searchText}
              onChange={(e) => {
                setSearchText(e.target.value);
                setPage(1);
              }}
            />
          </label>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row w-full lg:w-auto gap-4">
          {/* Category */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="p-2 rounded-sm border border-base-300 bg-base-100 w-full md:w-48 focus:outline-none focus:border-primary focus:ring-0"
          >
            <option>All Categories</option>
            <option>Garbage</option>
            <option>Road Damage</option>
            <option>Public Safety</option>
            <option>Broken Public Property</option>
            <option>Waterlogging</option>
            <option>Illegal Construction</option>
          </select>

          {/* Status */}
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="p-2 rounded-sm border border-base-300 bg-base-100 w-full md:w-40 focus:outline-none focus:border-primary focus:ring-0"
          >
            <option>All Status</option>
            <option>Pending</option>
            <option>On Going</option>
            <option>Ended</option>
          </select>
        </div>
      </div>

      {/* Issues Grid */}
      {loadingAllIssues ? (
        <div className="flex justify-center items-center min-h-[300px]">
          <LoadingSpinner />
        </div>
      ) : displayIssues.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayIssues.map((issue) => (
            <LatestIssueCard key={issue._id} issue={issue} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 border border-dashed border-base-300 rounded-sm">
          <h3 className="text-xl font-semibold opacity-50">
            No issues found for these filters.
          </h3>
          <button
            onClick={() => {
              setSearchText("");
              setSelectedCategory("All Categories");
              setSelectedStatus("All Status");
            }}
            className="btn btn-link text-primary"
          >
            Reset all filters
          </button>
        </div>
      )}

      {/* Pagination */}
      <div className="flex justify-center items-center gap-2 mt-8">
        <button
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page === 1}
          className="btn btn-sm md:btn-md btn-outline btn-primary rounded-sm disabled:opacity-50"
        >
          {"< "}Prev
        </button>
        <div className="join gap-1">
          <button className="join-item btn btn-sm md:btn-md btn-primary rounded-sm shadow-sm">
            {page}
          </button>
        </div>
        <button
          onClick={() => setPage((p) => p + 1)}
          disabled={page >= totalPages}
          className="btn btn-sm md:btn-md btn-outline btn-primary rounded-sm disabled:opacity-50"
        >
          Next {">"}
        </button>
      </div>
    </div>
  );
};

export default All_Issue;
