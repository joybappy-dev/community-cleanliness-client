import React, { use, useEffect, useState } from "react";
import AuthContext from "../components/AuthContext";

const My_Issue = () => {
  const { user } = use(AuthContext);
  const [myIssues, setMyIssues] = useState([]);
  useEffect(() => {
    fetch(`https://cleanliness-api.vercel.app/my-issues?email=${user?.email}`)
      .then((res) => res.json())
      .then((data) => {
        setMyIssues(data);
      });
  }, [user?.email]);

  console.log(myIssues);

  return (
    <div className="max-w-7xl mx-auto my-10">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">
        My Issues ({myIssues.length})
      </h2>

      <div className="overflow-x-auto ">
        <table className="table w-full">
          {/* Table Head */}
          <thead className="bg-base-200 text-gray-800 text-sm md:text-base">
            <tr>
              <th className="text-center">SL</th>
              <th>Issue</th>
              <th>Status</th>
              <th className="text-right">Action</th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody>
            {myIssues.map((issue, idx) => (
              <tr
                key={issue?._id}
                className="hover:bg-base-100 transition-all duration-200"
              >
                {/* SL */}
                <th className="text-center text-sm md:text-base py-3">
                  {idx + 1}
                </th>

                {/* Contributor */}
                <td className="py-3">
                  <div className="flex items-center gap-3">
                    <div className="avatar">
                      <img
                        className="md:w-32 md:h-20 hidden md:block object-cover "
                        src={issue?.image}
                        alt=""
                      />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800 text-sm md:text-base">
                        {issue?.title}
                      </p>
                      <p className="text-xs md:text-sm text-gray-500 truncate max-w-[120px] md:max-w-none">
                        {issue?.category}
                      </p>
                    </div>
                  </div>
                </td>

                {/* Issue */}
                <td className="py-3">
                  <p className="font-medium text-gray-700 text-sm md:text-base truncate max-w-[140px] md:max-w-none">
                    {issue?.status}
                  </p>
                </td>

                {/* Amount */}
                <td className="text-right flex gap-4">
                  <button className="btn btn-sm btn-primary">Update</button>
                  <button className="btn btn-sm bg-red-500 text-white">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default My_Issue;
