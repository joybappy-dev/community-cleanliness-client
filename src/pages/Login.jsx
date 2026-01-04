import React, { use, useState } from "react";
import { Link, useNavigate } from "react-router";
import { FaGoogle } from "react-icons/fa";
import AuthContext from "../components/AuthContext";
import toast from "react-hot-toast";

const Login = () => {
  const { googleLogin, signInUser, setLoadingUser } = use(AuthContext);
  const navigate = useNavigate();

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const validate = (email, password) => {
    const newErrors = {};

    if (!email) newErrors.email = "Email is required";
    if (!password) newErrors.password = "Password is required";
    if (password && password.length < 6)
      newErrors.password = "Password must be at least 6 characters";

    return newErrors;
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value.trim();
    const password = form.password.value;

    const validationErrors = validate(email, password);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const res = await signInUser(email, password);
      toast.success(`Welcome back, ${res.user?.displayName || "Citizen"}`);
      navigate("/");
    } catch (err) {
      setErrors({ general: "Invalid email or password" });
    } finally {
      setSubmitting(false);
      setLoadingUser(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await googleLogin();
      toast.success("Logged in with Google");
      navigate("/");
    } catch (err) {
      if (err.code !== "auth/popup-closed-by-user")
        toast.error("Google login failed");
    } finally {
      setLoadingUser(false);
    }
  };

  return (
    <div className="min-h-screen bg-base-200 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md bg-base-100 border border-base-300 rounded-sm shadow-sm p-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold">
            Welcome <span className="text-primary">Back</span>
          </h1>
          <p className="text-base-content/70 mt-2">
            Login to continue making your community cleaner
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-5">
          {/* Email */}
          <div>
            <label className="label font-medium">Email</label>
            <input
              type="email"
              name="email"
              className={`input input-bordered w-full rounded-sm ${
                errors.email ? "border-error" : ""
              }`}
              placeholder="Enter your email"
            />
            {errors.email && (
              <p className="text-error text-sm mt-1">{errors.email}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <div className="flex justify-between items-center">
              <label className="label font-medium">Password</label>
              <Link to="#" className="text-xs text-primary hover:underline">
                Forgot password?
              </Link>
            </div>
            <input
              type="password"
              name="password"
              className={`input input-bordered w-full rounded-sm ${
                errors.password ? "border-error" : ""
              }`}
              placeholder="Enter your password"
            />
            {errors.password && (
              <p className="text-error text-sm mt-1">{errors.password}</p>
            )}
          </div>

          {/* General Error */}
          {errors.general && (
            <div className="text-error text-sm border border-error/30 bg-error/5 p-2 rounded-sm">
              {errors.general}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={submitting}
            className="btn btn-primary w-full rounded-sm text-lg"
          >
            {submitting ? "Logging in..." : "Login"}
          </button>
        </form>

        {/* Divider */}
        <div className="divider my-6 text-sm opacity-50">OR</div>

        {/* Google */}
        <button
          onClick={handleGoogleLogin}
          className="btn btn-outline btn-primary w-full rounded-sm gap-3"
        >
          <svg
          className="rounded-full"
            aria-label="Google logo"
            width="20"
            height="20"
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
          Continue with Google
        </button>

        {/* Footer */}
        <p className="text-center mt-6 text-base-content/70">
          Don’t have an account?{" "}
          <Link
            to="/register"
            className="text-primary font-semibold hover:underline"
          >
            Register
          </Link>
        </p>

        <div className="text-center mt-4">
          <Link to="/" className="btn btn-link btn-sm opacity-60">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
