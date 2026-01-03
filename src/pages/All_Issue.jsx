import React, { useEffect, useState } from "react";
import IssueCard from "../components/IssueCard";

const All_Issue = () => {
  const [allIssues, setAllIssues] = useState([]);
  const [loadingAllIssues, setLoadingAllIssues] = useState(true);
  useEffect(() => {
    fetch("https://community-cleanliness-server-gold.vercel.app/all-issues")
      .then((res) => res.json())
      .then((data) => {
        setAllIssues(data);
        setLoadingAllIssues(false);
      });
  }, []);

  if (loadingAllIssues) {
    return (
      <div className="w-7xl mx-auto">
        <span className="min-h-screen  loading loading-dots  loading-xl mx-auto text-secondary"></span>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto my-10">
      <h2 className="my-10 text-3xl md:text-4xl font-bold text-center">
        All <span className="text-secondary">Issue</span>
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 p-2">
        {allIssues.map((issue) => (
          <IssueCard key={issue?._id} issue={issue}></IssueCard>
        ))}
      </div>
    </div>
  );
};

export default All_Issue;
