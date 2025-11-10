import React from "react";
import regisgerImage from "../assets/register.jpg";
import { Link } from "react-router";
import { FaHome } from "react-icons/fa";

const Register = () => {
  return (
    <div className="border md:grid grid-cols-12">
      {/* IMAGE LEFT */}
      <div className="col-span-9">
        <img className="w-full max-h-screen" src={regisgerImage} alt="" />
      </div>

      {/* LOGIN FORM RIGHT */}
      <div className="col-span-3 flex flex-col justify-center">
        <div className="w-full p-10 bg-white">
          <form>
            <fieldset className="fieldset">
              {/* NAME */}
              <label className="label">Name</label>
              <input
                type="text"
                className="input w-full"
                placeholder="Name"
                name="name"
              />

              {/* PHOTO URL*/}
              <label className="label">Photo</label>
              <input
                type="text"
                className="input w-full"
                placeholder="Photo URL"
                name="photo"
              />
              {/* EMAIL */}
              <label className="label">Email</label>
              <input
                type="email"
                className="input w-full"
                placeholder="Email"
                name="email"
              />

              {/* PASSWORD */}
              <label className="label">Password</label>
              <input
                type="password"
                className="input w-full"
                placeholder="Password"
                name="password"
              />

              <div>
                <a className="link link-hover">Forgot password?</a>
              </div>

              {/* LOGIN BUTTON */}
              <button className="btn btn-primary mt-4 ">Register</button>
            </fieldset>
          </form>

          {/* Google */}
          <button className="btn w-full bg-white text-black border-secondary mt-1">
            <svg
              aria-label="Google logo"
              width="16"
              height="16"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 512 512"
            >
              <g>
                <path d="m0 0H512V512H0" fill="#fff"></path>
                <path
                  fill="#34a853"
                  d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"
                ></path>
                <path
                  fill="#4285f4"
                  d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"
                ></path>
                <path
                  fill="#fbbc02"
                  d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"
                ></path>
                <path
                  fill="#ea4335"
                  d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"
                ></path>
              </g>
            </svg>
            Login with Google
          </button>

          <p className="text-sm mt-1">
            Already have an account?{" "}
            <span>
              <Link
                to="/login"
                className="text-primary hover:text-secondary font-semibold hover:underline"
              >
                Login
              </Link>
            </span>
          </p>
        </div>

        <div className="flex justify-center mt-20">
          {/* HOME BUTTON */}
          <Link to="/">
            <button className="btn btn-primary">
              <FaHome />
              Return Home
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
