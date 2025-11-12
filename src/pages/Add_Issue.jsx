import React from "react";

const Add_Issue = () => {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="md:grid grid-cols-2 min-h-[calc(100vh-350px)] my-20">
        <div className=" flex justify-center items-center">
          <h2 className="text-3xl md:text-7xl font-bold text-primary text-center leading-snug">
            Add <br /> Your Complaint To Fix It 🔜
          </h2>
        </div>
        <div className=" md:flex w-full mx-auto justify-center items-center my-10 px-4 ">
          <form className="grid grid-cols-1 md:grid-cols-2 gap-4 rounded-2xl p-10 shadow-2xl">
            {/* Title */}
            <div className="flex flex-col">
              <label className="label">Issue Title</label>
              <input
                type="text"
                className="input w-full"
                placeholder="Enter Your Issue Title"
                name="title"
              />
            </div>

            {/* Category */}
            <div className="flex flex-col">
              <label className="label">Category</label>
              <select className="select w-full" name="category" defaultValue="">
                <option disabled value="">
                  Select Issue Category
                </option>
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

            {/* Location */}
            <div className="flex flex-col">
              <label className="label">Location</label>
              <input
                type="text"
                className="input w-full"
                placeholder="Enter Location"
                name="location"
              />
            </div>

            {/* Amount */}
            <div className="flex flex-col">
              <label className="label">Amount</label>
              <input
                type="text"
                className="input w-full"
                placeholder="Enter Amount"
                name="amount"
              />
            </div>

            {/* Description (full width) */}
            <div className="flex flex-col md:col-span-2">
              <label className="label">Description</label>
              <input
                type="text"
                className="input w-full"
                placeholder="Enter Description"
                name="description"
              />
            </div>

            {/* Image */}
            <div className="flex flex-col md:col-span-2">
              <label className="label">Image</label>
              <input
                type="text"
                className="input w-full"
                placeholder="Enter Image URL"
                name="image"
              />
            </div>

            {/* Status */}
            <div className="flex flex-col">
              <label className="label">Status</label>
              <input
                defaultValue="On Going"
                readOnly
                type="text"
                className="input w-full"
                name="status"
              />
            </div>

            {/* Date */}
            <div className="flex flex-col">
              <label className="label">Date</label>
              <input
                defaultValue="new date"
                readOnly
                type="text"
                className="input w-full"
                name="date"
              />
            </div>

            {/* Email */}
            <div className="flex flex-col md:col-span-2">
              <label className="label">Email</label>
              <input
                defaultValue="useremail@.com"
                readOnly
                type="email"
                className="input w-full"
                name="email"
              />
            </div>

            <div className="md:col-span-2">
              <button className="btn btn-primary mt-4 w-full">Submit</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Add_Issue;
