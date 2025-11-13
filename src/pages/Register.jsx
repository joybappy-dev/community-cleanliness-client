import React, { use, useState } from "react";
import regisgerImage from "../assets/register.jpg";
import { Link, useNavigate } from "react-router";
import { FaHome } from "react-icons/fa";
import AuthContext from "../components/AuthContext";
import Swal from "sweetalert2";

const Register = () => {
  const navigate = useNavigate();
  const { createUser, googleLogin } = use(AuthContext);
  const [pserror, setPserror] = useState(null);
  const uppercase = /[A-Z]/;
  const lowercase = /[a-z]/;

  // EP REGISTER
  const handleRegister = (e) => {
    e.preventDefault();
    const displayName = e.target.name.value;
    const photoURL = e.target.photo.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    setPserror("");
    if (password.length < 6) {
      setPserror("password mustbe 6 or more character");
      return;
    }
    if (!uppercase.test(password)) {
      setPserror("Must have an uppercase letter");
      return;
    }
    if (!lowercase.test(password)) {
      setPserror("Must have a lowercase letter");
      return;
    }

    createUser(email, password)
      .then(() => {
        Swal.fire({
          title: "User Created Successfully",
          icon: "success",
          draggable: false,
        });
        navigate("/");
      })
      .catch((error) => {
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: `${error.code}`,
        });
      });
  };

  // GOOGLE LOGIN
  const handleGoogleLogin = () => {
    googleLogin()
      .then(() => {
        Swal.fire({
          title: "Logged in Successfully",
          icon: "success",
          draggable: false,
        });
        navigate("/");
      })
      .catch((error) => {
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: `${error.code}`,
        });
      });
  };

  return (
    <div className=" md:grid grid-cols-12">
      {/* IMAGE LEFT */}
      <div className="col-span-9">
        <img
          className="w-full object-cover md:h-screen"
          src={regisgerImage}
          alt=""
        />
      </div>

      {/* LOGIN FORM RIGHT */}
      <div className="col-span-3 flex flex-col justify-center">
        <div className="w-full p-10 bg-white">
          <form onSubmit={handleRegister}>
            <fieldset className="fieldset">
              {/* NAME */}
              <label className="label">Name</label>
              <input
                type="text"
                className="input w-full"
                placeholder="Name"
                name="name"
                required
              />

              {/* PHOTO URL*/}
              <label className="label">Photo</label>
              <input
                type="text"
                className="input w-full"
                placeholder="Photo URL"
                name="photo"
                required
              />
              {/* EMAIL */}
              <label className="label">Email</label>
              <input
                type="email"
                className="input w-full"
                placeholder="Email"
                name="email"
                required
              />

              {/* PASSWORD */}
              <label className="label">Password</label>
              <input
                type="password"
                className="input w-full"
                placeholder="Password"
                name="password"
                required
              />
              <p className="text-red-500">{pserror} j</p>

              {/* LOGIN BUTTON */}
              <button className="btn btn-primary mt-4 ">Register</button>
            </fieldset>
          </form>

          {/* Google */}
          <button
            onClick={handleGoogleLogin}
            className="btn w-full bg-white  border-secondary mt-1"
          >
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

        <div className="flex justify-center mt-0">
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
