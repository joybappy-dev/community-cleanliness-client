import { useEffect, useState } from "react";
import LatestIssueCard from "./LatestIssueCard";

const LatestIssueCards = () => {
  const [latestIssues, setLatestIssues] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://community-cleanliness-server-gold.vercel.app/latest-issues")
      .then((res) => res.json())
      .then((data) => {
        setLatestIssues(data);
        setLoading(false);
      });
  }, []);

  if (latestIssues.length === 0) {
    return (
      <p className="text-white font-bold text-center">No Complaints To Show</p>
    );
  }

  return (
    <div className="">
      {loading ? (
        <span className="loading loading-dots  loading-xl mx-auto text-secondary"></span>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {latestIssues.map((issue) => (
            <LatestIssueCard key={issue?._id} issue={issue}></LatestIssueCard>
          ))}
        </div>
      )}
    </div>
  );
};

export default LatestIssueCards;
