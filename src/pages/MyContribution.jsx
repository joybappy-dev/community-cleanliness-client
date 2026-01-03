import React, { use, useEffect, useState } from "react";
import AuthContext from "../components/AuthContext";

const MyContribution = () => {
  const { user } = use(AuthContext);
  const [myContributions, setMyContributions] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetch(
      `https://community-cleanliness-server-gold.vercel.app/my-contributions?email=${user?.email}`
    )
      .then((res) => res.json())
      .then((data) => {
        setMyContributions(data);
        setLoading(false);
      });
  }, [user?.email]);

  return (
    <div className="max-w-7xl mx-auto my-10">
      <div>
        {loading ? (
          <span className="min-h-screen flex justify-center items-center loading loading-dots loading-xl text-secondary mx-5"></span>
        ) : (
          <h2 className="text-3xl md:text-4xl font-bold text-center">
            My Contribution({myContributions.length})
          </h2>
        )}
      </div>

      <div className="overflow-x-auto max-w-7xl mx-auto my-10">
        <table className="table w-full border border-gray-700">
          {/* Table Head */}
          <thead className="bg-base-200 text-sm md:text-base">
            <tr>
              <th className="text-center">SL</th>
              <th>Issue Title</th>
              <th>Category</th>
              <th>Paid Amount</th>
              <th>Date</th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody>
            {myContributions.map((issue, idx) => (
              <tr className="hover:bg-base-100 bg-base-300 transition-all duration-200">
                <th className="text-center py-3">{idx + 1}</th>
                <td className="py-3">{issue?.title}</td>
                <td className="py-3">{issue?.category}</td>
                <td className="py-3">$50</td>
                <td className="py-3">2025-11-01</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <button className="btn">Download PDF</button>
    </div>
  );
};

export default MyContribution;
