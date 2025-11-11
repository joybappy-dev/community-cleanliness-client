import { useEffect, useState } from "react";
import LatestIssueCard from "./LatestIssueCard";

const LatestIssueCards = () => {
  const [latestIssues, setLatestIssues] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/latest-issues")
      .then((res) => res.json())
      .then((data) => {
        setLatestIssues(data);
      });
  }, []);
  return (
    <div>
      <h2 className="text-4xl text-primary text-center">Latest Issues</h2>
      <div>
        {latestIssues.map((issue) => (
          <LatestIssueCard key={issue?._id} issue={issue}></LatestIssueCard>
        ))}
      </div>
    </div>
  );
};

export default LatestIssueCards;
