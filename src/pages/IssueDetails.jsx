import React, { use, useEffect, useRef, useState } from "react";
import { useParams, Link } from "react-router";
import AuthContext from "../components/AuthContext";
import toast from "react-hot-toast";
import {
  MdLocationOn,
  MdCalendarToday,
  MdCategory,
  MdAttachMoney,
} from "react-icons/md";
import { FaCheckCircle, FaClock, FaTimesCircle } from "react-icons/fa";
import LoadingSpinner from "../components/LoadingSpinner/LoadingSpinner";

const IssueDetails = () => {
  const [issue, setIssue] = useState({});
  const [contributions, setContributions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [relatedIssues, setRelatedIssues] = useState([]);

  const { id } = useParams();
  const modalRef = useRef(null);
  const { user } = use(AuthContext);

  // Get today's date in format yy-MM-dd
  const formatDate = (date) => {
    const year = String(date.getFullYear()).slice(-2);
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };
  const today = formatDate(new Date());

  // Fetch issue details
  useEffect(() => {
    fetch(
      `https://community-cleanliness-server-gold.vercel.app/issue-details/${id}`
    )
      .then((res) => res.json())
      .then((data) => {
        setIssue(data);
        setLoading(false);
      });
  }, [id]);

  // Fetch contributions
  useEffect(() => {
    fetch(
      `https://community-cleanliness-server-gold.vercel.app/issue/${id}/contributions`
    )
      .then((res) => res.json())
      .then((data) => setContributions(data));
  }, [id]);

  // Fetch related issues (same category)
  useEffect(() => {
    if (issue.category) {
      fetch(`https://community-cleanliness-server-gold.vercel.app/all-issues`)
        .then((res) => res.json())
        .then((data) => {
          const related = data
            .filter(
              (item) => item.category === issue.category && item._id !== id
            )
            .slice(0, 3);
          setRelatedIssues(related);
        });
    }
  }, [issue.category, id]);

  const {
    category,
    title,
    date,
    amount,
    location,
    description,
    image,
    status,
    email,
  } = issue;

  const getStatusBadge = (status) => {
    switch (status?.toLowerCase()) {
      case "resolved":
        return { color: "badge-success", icon: <FaCheckCircle /> };
      case "in progress":
        return { color: "badge-warning", icon: <FaClock /> };
      case "ended":
        return { color: "badge-error", icon: <FaTimesCircle /> };
      default:
        return { color: "badge-info", icon: <FaClock /> };
    }
  };

  const handleModalSubmit = (e) => {
    e.preventDefault();

    const formData = {
      title: e.target.title.value,
      category: e.target.category.value,
      amount: parseInt(e.target.amount.value),
      contributorName: e.target.contributorName.value,
      email: e.target.email.value,
      phone: e.target.phone.value,
      address: e.target.address.value,
      date: e.target.date.value,
      additional: e.target.additional.value,
      issueId: issue._id,
    };

    fetch(
      "https://community-cleanliness-server-gold.vercel.app/add-contribution",
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(formData),
      }
    )
      .then((res) => res.json())
      .then((data) => {
        if (data.insertedId) {
          setContributions([...contributions, formData]);
          toast.success("Contribution Added Successfully!");
          e.target.reset();
          modalRef.current.close();
        }
      });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner></LoadingSpinner>
      </div>
    );
  }

  const statusBadge = getStatusBadge(status);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header Section */}
      <div className="mb-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <h1 className="text-3xl md:text-4xl font-bold text-base-content">
            {title}
          </h1>
          <span
            className={`badge ${statusBadge.color} gap-2 text-white font-semibold py-3 px-4`}
          >
            {statusBadge.icon}
            {status}
          </span>
        </div>

        {/* Meta Information */}
        <div className="flex flex-wrap gap-4 text-sm text-base-content/70">
          <div className="flex items-center gap-2">
            <MdCategory className="text-primary" size={18} />
            <span className="badge badge-primary badge-outline">
              {category}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <MdLocationOn className="text-secondary" size={18} />
            <span>{location}</span>
          </div>
          <div className="flex items-center gap-2">
            <MdCalendarToday className="text-info" size={18} />
            <span>{date}</span>
          </div>
          <div className="flex items-center gap-2">
            <MdAttachMoney className="text-success" size={18} />
            <span className="font-semibold">${amount}</span>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Image */}
          <div className="rounded-sm overflow-hidden shadow-sm">
            <img
              src={image}
              alt={title}
              className="w-full h-[400px] object-cover"
            />
          </div>

          {/* Overview Section */}
          <div className="bg-base-100 p-6 rounded-sm shadow-sm border border-base-300">
            <h2 className="text-2xl font-bold mb-4 text-base-content">
              Overview
            </h2>
            <p className="text-base-content/70 leading-relaxed">
              {description}
            </p>
          </div>

          {/* Key Information */}
          <div className="bg-base-100 p-6 rounded-sm shadow-sm border border-base-300">
            <h2 className="text-2xl font-bold mb-4 text-base-content">
              Key Information
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex justify-between py-2 border-b border-base-300">
                <span className="font-semibold">Category:</span>
                <span className="text-base-content/70">{category}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-base-300">
                <span className="font-semibold">Status:</span>
                <span className="text-base-content/70">{status}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-base-300">
                <span className="font-semibold">Location:</span>
                <span className="text-base-content/70">{location}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-base-300">
                <span className="font-semibold">Budget:</span>
                <span className="text-base-content/70">${amount}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-base-300">
                <span className="font-semibold">Reported Date:</span>
                <span className="text-base-content/70">{date}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-base-300">
                <span className="font-semibold">Contact:</span>
                <span className="text-base-content/70 truncate">{email}</span>
              </div>
            </div>
          </div>

          {/* Contributions Section */}
          <div className="bg-base-100 p-6 rounded-sm shadow-sm border border-base-300">
            <h2 className="text-2xl font-bold mb-6 text-base-content">
              Contributions ({contributions.length})
            </h2>

            {contributions.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="table w-full">
                  <thead>
                    <tr className="bg-base-200">
                      <th className="text-center">#</th>
                      <th>Contributor</th>
                      <th className="text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {contributions.map((contribution, idx) => (
                      <tr key={idx} className="hover:bg-base-200">
                        <td className="text-center">{idx + 1}</td>
                        <td>
                          <div className="flex items-center gap-3">
                            <div className="avatar placeholder">
                              <div className="bg-primary text-white rounded-full w-10">
                                <span className="text-lg">
                                  {contribution.contributorName
                                    ?.charAt(0)
                                    .toUpperCase()}
                                </span>
                              </div>
                            </div>
                            <div>
                              <p className="font-semibold">
                                {contribution.contributorName}
                              </p>
                              <p className="text-sm text-base-content/70">
                                {contribution.email}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="text-right font-bold text-success">
                          ${contribution.amount}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-8 text-base-content/50">
                <p>No contributions yet. Be the first to contribute!</p>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Contribute Card */}
          <div className="bg-base-100 text-white p-6 rounded-sm shadow-sm">
            <h3 className="text-xl font-bold mb-3">Support This Issue</h3>
            <p className="mb-4 text-sm">
              Your contribution helps resolve community issues faster
            </p>  
            <button
              onClick={() => modalRef.current.showModal()}
              className="btn btn-primary w-full"
            >
              Contribute Now
            </button>
          </div>

          {/* Related Issues */}
          {relatedIssues.length > 0 && (
            <div className="bg-base-100 p-6 rounded-sm shadow-sm border border-base-300">
              <h3 className="text-xl font-bold mb-4 text-base-content">
                Related Issues
              </h3>
              <div className="space-y-4">
                {relatedIssues.map((related) => (
                  <Link
                    key={related._id}
                    to={`/issue-details/${related._id}`}
                    className="block p-3 rounded-sm hover:bg-base-200 transition-colors border border-base-300"
                  >
                    <p className="font-semibold text-sm mb-1 line-clamp-2">
                      {related.title}
                    </p>
                    <div className="flex items-center gap-2 text-xs text-base-content/70">
                      <MdLocationOn size={14} />
                      <span>{related.location}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Contribution Modal */}
      <dialog ref={modalRef} className="modal">
        <div className="modal-box max-w-2xl bg-base-100">
          <h3 className="font-bold text-2xl mb-6 text-base-content">
            Make a Contribution
          </h3>

          <div onSubmit={handleModalSubmit}>
            <div className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="label">
                    <span className="label-text">Issue Title</span>
                  </label>
                  <input
                    type="text"
                    className="input input-bordered w-full"
                    name="title"
                    defaultValue={title}
                    readOnly
                  />
                </div>

                <div>
                  <label className="label">
                    <span className="label-text">Your Name *</span>
                  </label>
                  <input
                    type="text"
                    className="input input-bordered w-full"
                    name="contributorName"
                    placeholder="Enter your name"
                    required
                  />
                </div>

                <div>
                  <label className="label">
                    <span className="label-text">Amount ($) *</span>
                  </label>
                  <input
                    type="number"
                    className="input input-bordered w-full"
                    name="amount"
                    placeholder="Enter amount"
                    required
                  />
                </div>

                <div>
                  <label className="label">
                    <span className="label-text">Phone *</span>
                  </label>
                  <input
                    type="tel"
                    className="input input-bordered w-full"
                    name="phone"
                    placeholder="Enter phone number"
                    required
                  />
                </div>

                <div>
                  <label className="label">
                    <span className="label-text">Category *</span>
                  </label>
                  <select
                    className="select select-bordered w-full"
                    name="category"
                    required
                    r
                    defaultValue={issue?.category}
                  >
                    <option value="">Select category</option>
                    <option value="Garbage">Garbage</option>
                    <option value="Illegal Construction">
                      Illegal Construction
                    </option>
                    <option value="Broken Public Property">
                      Broken Public Property
                    </option>
                    <option value="Road Damage">Road Damage</option>
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label className="label">
                    <span className="label-text">Address *</span>
                  </label>
                  <input
                    type="text"
                    className="input input-bordered w-full"
                    name="address"
                    placeholder="Enter your address"
                    required
                  />
                </div>

                <div>
                  <label className="label">
                    <span className="label-text">Date</span>
                  </label>
                  <input
                    type="text"
                    className="input input-bordered w-full"
                    name="date"
                    defaultValue={today}
                    readOnly
                  />
                </div>

                <div>
                  <label className="label">
                    <span className="label-text">Email</span>
                  </label>
                  <input
                    type="email"
                    className="input input-bordered w-full"
                    name="email"
                    defaultValue={user?.email}
                    readOnly
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="label">
                    <span className="label-text">Additional Information</span>
                  </label>
                  <textarea
                    className="textarea textarea-bordered w-full"
                    name="additional"
                    rows="3"
                    placeholder="Any additional notes..."
                  ></textarea>
                </div>
              </div>

              <div className="flex gap-3 justify-end mt-6">
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => modalRef.current.close()}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Submit Contribution
                </button>
              </div>
            </div>
          </div>
        </div>
        <div method="dialog" className="modal-backdrop">
          <button onClick={() => modalRef.current.close()}>close</button>
        </div>
      </dialog>
    </div>
  );
};

export default IssueDetails;
