import { useEffect, useState } from "react";
import LatestIssueCard from "./LatestIssueCard";

const LatestIssueCards = () => {
  const [latestIssues, setLatestIssues] = useState([]);

  useEffect(() => {
    fetch("https://cleanliness-api.vercel.app/latest-issues")
      .then((res) => res.json())
      .then((data) => {
        setLatestIssues(data);
      });
  }, []);

  if (latestIssues.length === 0) {
    return (
      <p className="text-gray-500 font-bold text-center">
        No Complaints To Show
      </p>
    );
  }

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {latestIssues.map((issue) => (
          <LatestIssueCard key={issue?._id} issue={issue}></LatestIssueCard>
        ))}
      </div>
    </div>
  );
};

export default LatestIssueCards;
