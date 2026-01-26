import React, { use, useState } from "react";
import { Link, useNavigate } from "react-router";
import { FaArrowLeft, FaCloudUploadAlt, FaMapMarkerAlt } from "react-icons/fa";
import AuthContext from "../components/AuthContext";
import toast from "react-hot-toast";

const AddIssue = () => {
  const { user } = use(AuthContext);
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  const handleAddIssue = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    const form = e.target;
    const issueData = {
      title: form.title.value,
      category: form.category.value,
      location: form.location.value,
      description: form.description.value,
      thumbnail: form.thumbnail.value,
      email: user?.email,
      userName: user?.displayName,
      userPhoto: user?.photoURL,
      status: "Pending",
      postedAt: new Date().toISOString(),
    };

    try {
      const res = await fetch(
        "https://community-cleanliness-server-gold.vercel.app/add-issue",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(issueData),
        },
      );
      const data = await res.json();
      if (data.insertedId) {
        toast.success("Issue Reported Successfully!");
        navigate("/all-issue");
      }
    } catch (error) {
      toast.error("Failed to report issue");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-base-200 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-2xl bg-base-100 border border-base-300 rounded-sm shadow-sm p-6 md:p-10">
        {/* Header - Matching Login Style */}
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-bold">
            Report New <span className="text-primary">Issue</span>
          </h1>
          <p className="text-base-content/70 mt-2">
            Fill in the details to alert the community authorities
          </p>
        </div>

        {/* User Context Strip (Optional but professional) */}
        <div className="flex items-center gap-3 mb-8 p-3 bg-base-200/50 rounded-sm border border-dashed border-base-300">
          <img
            src={user?.photoURL}
            alt=""
            className="w-10 h-10 rounded-full border border-primary"
          />
          <div className="text-left">
            <p className="text-xs font-bold opacity-60 uppercase">
              Reporting as
            </p>
            <p className="text-sm font-semibold">
              {user?.displayName || "Citizen"}
            </p>
          </div>
        </div>

        {/* Form - Matching Login Spacing */}
        <form onSubmit={handleAddIssue} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Issue Title */}
            <div>
              <label className="label font-medium">Issue Title</label>
              <input
                type="text"
                name="title"
                className="input input-bordered w-full rounded-sm focus:outline-primary"
                placeholder="Brief title of the problem"
                required
              />
            </div>

            {/* Category */}
            <div>
              <label className="label font-medium">Category</label>
              <select
                name="category"
                className="select select-bordered w-full rounded-sm focus:outline-primary"
                required
              >
                <option value="Garbage">Garbage</option>
                <option value="Waterlogging">Waterlogging</option>
                <option value="Road Damage">Road Damage</option>
                <option value="Public Safety">Public Safety</option>
                <option value="Broken Public Property">
                  Broken Public Property
                </option>
                <option value="Illegal Construction">
                  Illegal Construction
                </option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Location */}
            <div>
              <label className="label font-medium flex items-center gap-2">
                <FaMapMarkerAlt className="text-primary text-xs" /> Location
              </label>
              <input
                type="text"
                name="location"
                className="input input-bordered w-full rounded-sm focus:outline-primary"
                placeholder="e.g. Mirpur, Dhaka"
                required
              />
            </div>

            {/* Image URL */}
            <div>
              <label className="label font-medium flex items-center gap-2">
                <FaCloudUploadAlt className="text-primary text-xs" /> Image URL
              </label>
              <input
                type="text"
                name="thumbnail"
                className="input input-bordered w-full rounded-sm focus:outline-primary"
                placeholder="https://link-to-photo.com"
                required
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="label font-medium">Description</label>
            <textarea
              name="description"
              rows="4"
              className="textarea textarea-bordered w-full rounded-sm focus:outline-primary text-base"
              placeholder="Provide more details about the issue..."
              required
            ></textarea>
          </div>

          {/* Submit Button - Matching Login Button Style */}
          <div className="pt-4">
            <button
              type="submit"
              disabled={submitting}
              className="btn btn-primary w-full rounded-sm text-lg text-white"
            >
              {submitting ? "Submitting Report..." : "Submit Report"}
            </button>
          </div>
        </form>

        {/* Footer Links */}
        <div className="text-center mt-8 pt-6 border-t border-base-200">
          <Link
            to="/"
            className="btn btn-link btn-sm opacity-60 no-underline hover:no-underline flex items-center justify-center gap-2"
          >
            <FaArrowLeft size={12} /> Back to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AddIssue;
