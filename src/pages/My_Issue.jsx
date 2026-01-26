import React, { useEffect, useRef, useState, useContext } from "react";
import AuthContext from "../components/AuthContext";
import Swal from "sweetalert2";
import { FaTrashAlt, FaEdit, FaExclamationCircle } from "react-icons/fa";

const My_Issue = () => {
  const { user } = useContext(AuthContext);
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
      text: "This report will be permanently removed.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#570df8",
      cancelButtonColor: "#ef4444",
      confirmButtonText: "Yes, delete it!",
      customClass: { popup: "rounded-sm" },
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
              setMyIssues(myIssues.filter((issue) => issue._id !== id));
              Swal.fire("Deleted!", "Issue has been removed.", "success");
            }
          });
      }
    });
  };

  const openModal = (issue) => {
    setUpdateId(issue._id);
    if (selectRef.current) selectRef.current.value = issue.status || "";
    modalRef.current.showModal();
  };

  const handleUpdate = () => {
    const status = selectRef.current.value;
    fetch(
      `https://community-cleanliness-server-gold.vercel.app/issue/update/${updateId}`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      }
    )
      .then((res) => res.json())
      .then(() => {
        setMyIssues(
          myIssues.map((i) => (i._id === updateId ? { ...i, status } : i))
        );
        modalRef.current.close();
      });
  };

  return (
    <div className="min-h-screen bg-base-200 py-10 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header - Styled like Login Title */}
        <div className="mb-10 text-left">
          <h1 className="text-3xl md:text-4xl font-bold">
            My Reported <span className="text-primary">Issues</span>
          </h1>
          <p className="text-base-content/60 mt-2 flex items-center gap-2 font-medium">
            <FaExclamationCircle className="text-primary" />
            Managing {myIssues.length} active community reports
          </p>
        </div>

        {/* Dashboard Table Container - Styled like the Login Card */}
        <div className="bg-base-100 border border-base-300 rounded-sm shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="table w-full border-collapse">
              {/* Table Head - Clean and Professional */}
              <thead className="bg-base-200/60 border-b border-base-300">
                <tr className="text-base-content uppercase text-xs tracking-wider">
                  <th className="py-5 px-6">Issue Details</th>
                  <th className="py-5 px-6">Location</th>
                  <th className="py-5 px-6 text-center">Status</th>
                  <th className="py-5 px-6 text-right">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-base-200">
                {myIssues.map((issue) => (
                  <tr
                    key={issue._id}
                    className="hover:bg-base-200/30 transition-colors group"
                  >
                    <td className="py-5 px-6">
                      <div className="flex items-center gap-4">
                        <div className="avatar">
                          <div className="w-20 h-14 rounded-sm border border-base-300 overflow-hidden">
                            <img
                              src={issue.thumbnail || issue.image}
                              alt="Thumbnail"
                              className="object-cover w-full h-full"
                            />
                          </div>
                        </div>
                        <div>
                          <p className="font-bold text-lg">{issue.title}</p>
                          <p className="text-sm opacity-60 font-medium">
                            {issue.category}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="py-5 px-6">
                      <p className="text-sm font-semibold opacity-80">
                        {issue.location || "N/A"}
                      </p>
                    </td>

                    <td className="py-5 px-6 text-center">
                      <span
                        className={`px-3 py-1 rounded-sm text-[10px] font-bold uppercase tracking-widest border ${
                          issue.status === "ended"
                            ? "bg-success/10 text-success border-success/20"
                            : issue.status === "on going"
                            ? "bg-info/10 text-info border-info/20"
                            : "bg-warning/10 text-warning border-warning/20"
                        }`}
                      >
                        {issue.status || "Pending"}
                      </span>
                    </td>

                    <td className="py-5 px-6">
                      <div className="flex justify-end gap-3">
                        <button
                          onClick={() => openModal(issue)}
                          className="btn btn-sm btn-primary rounded-sm px-4 text-white gap-2 shadow-sm"
                        >
                          <FaEdit size={14} /> Update
                        </button>
                        <button
                          onClick={() => handleDelete(issue._id)}
                          className="btn btn-sm btn-outline btn-error rounded-sm px-3 shadow-sm"
                        >
                          <FaTrashAlt size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Empty State */}
          {myIssues.length === 0 && (
            <div className="py-20 text-center">
              <p className="text-xl font-bold opacity-30 italic">
                No issues reported yet.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Modal - Exact Login Input Styles */}
      <dialog ref={modalRef} className="modal backdrop-blur-md">
        <div className="modal-box rounded-sm border border-base-300 p-8 shadow-2xl">
          <h3 className="font-bold text-2xl mb-2">
            Update Issue <span className="text-primary">Status</span>
          </h3>
          <p className="text-sm text-base-content/60 mb-6 font-medium">
            Keep the community informed on progress.
          </p>

          <div className="form-control">
            <label className="label text-sm font-bold">
              Select Current State
            </label>
            <select
              className="select select-bordered w-full rounded-sm focus:outline-primary border-base-300"
              ref={selectRef}
            >
              <option value="pending">Pending</option>
              <option value="on going">On Going</option>
              <option value="ended">Ended</option>
            </select>
          </div>

          <div className="modal-action mt-8 flex gap-3">
            <button
              onClick={handleUpdate}
              className="btn btn-primary flex-1 rounded-sm text-white"
            >
              Save Status
            </button>
            <form method="dialog" className="flex-1">
              <button className="btn btn-outline w-full rounded-sm">
                Cancel
              </button>
            </form>
          </div>
        </div>
      </dialog>
    </div>
  );
};

export default My_Issue;
