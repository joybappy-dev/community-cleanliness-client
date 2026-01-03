import React, { useEffect, useRef, useState } from "react";
import AuthContext from "../components/AuthContext";
import Swal from "sweetalert2";

const My_Issue = () => {
  const { user } = React.useContext(AuthContext);
  const modalRef = useRef(null);
  const selectRef = useRef(null);
  const [myIssues, setMyIssues] = useState([]);
  const [updateId, setUpdateId] = useState(null);

  useEffect(() => {
    fetch(
      `https://community-cleanliness-server-gold.vercel.app/my-issues?email=${user?.email}`
    )
      .then((res) => res.json())
      .then((data) => setMyIssues(data));
  }, [user?.email]);

  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(
          `https://community-cleanliness-server-gold.vercel.app/issue/${id}`,
          {
            method: "DELETE",
          }
        )
          .then((res) => res.json())
          .then((data) => {
            if (data.deletedCount) {
              Swal.fire("Deleted!", "Your issue has been deleted.", "success");
              setMyIssues(myIssues.filter((issue) => issue._id !== id));
            }
          });
      }
    });
  };

  const handleUpdate = () => {
    const status = selectRef.current.value;

    if (!updateId) return;

    fetch(
      `https://community-cleanliness-server-gold.vercel.app/issue/update/${updateId}`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      }
    )
      .then((res) => res.json())  
      .then((data) => {
        // Update the local state so table refreshes
        setMyIssues(
          myIssues.map((issue) =>
            issue._id === updateId ? { ...issue, status } : issue
          )
        );
        setUpdateId(null);
        modalRef.current.close();
      });
  };

  const openModal = (issue) => {
    setUpdateId(issue._id);
    // Set the current status in select
    if (selectRef.current) selectRef.current.value = issue.status || "";
    modalRef.current.showModal();
  };

  return (
    <div className="max-w-7xl mx-auto my-10">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">
        My Issues ({myIssues.length})
      </h2>

      <div className="overflow-x-auto">
        <table className="table w-full">
          <thead className="bg-base-200  text-sm md:text-base">
            <tr>
              <th className="text-center">SL</th>
              <th>Issue</th>
              <th>Status</th>
              <th className="text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {myIssues.map((issue, idx) => (
              <tr
                key={issue?._id}
                className="hover:bg-base-100 bg-base-300 transition-all duration-200"
              >
                <th className="text-center text-sm md:text-base py-3">
                  {idx + 1}
                </th>

                <td className="py-3">
                  <div className="flex items-center gap-3">
                    <div className="avatar">
                      <img
                        className="md:w-32 md:h-20 hidden md:block object-cover"
                        src={issue?.image}
                        alt=""
                      />
                    </div>
                    <div>
                      <p className="font-semibold text-white-800 text-sm md:text-base">
                        {issue?.title}
                      </p>
                      <p className="text-xs md:text-sm text-white truncate max-w-[120px] md:max-w-none">
                        {issue?.category}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="py-3">
                  <p className="font-medium text-white-700 text-sm md:text-base truncate max-w-[140px] md:max-w-none">
                    {issue?.status}
                  </p>
                </td>

                <td className="text-right flex gap-4">
                  <button
                    onClick={() => openModal(issue)}
                    className="btn btn-sm btn-primary"
                  >
                    Update
                  </button>
                  <button
                    onClick={() => handleDelete(issue?._id)}
                    className="btn btn-sm bg-red-500 text-white"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <dialog id="my_modal_1" ref={modalRef} className="modal">
        <div className="modal-box">
          <select className="select" name="status" ref={selectRef}>
            <option disabled>Select Status</option>
            <option value="on going">On Going</option>
            <option value="ended">Ended</option>
          </select>

          <div className="modal-action">
            <button onClick={handleUpdate} className="btn btn-primary">
              Update
            </button>
            <form method="dialog">
              <button className="btn">Close</button>
            </form>
          </div>
        </div>
      </dialog>
    </div>
  );
};

export default My_Issue;
