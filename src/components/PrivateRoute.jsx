import React, { use } from "react";
import AuthContext from "./AuthContext";
import { Navigate } from "react-router";

const PrivateRoute = ({ children }) => {
  const { user, loadingUser } = use(AuthContext);

  if (loadingUser) {
    return (
      <div className="flex justify-center items-center">
        <span className="loading loading-dots loading-xl text-secondary "></span>
      </div>
    );
  }

  if (user) {
    return children;
  } else {
    return <Navigate to="/login"></Navigate>;
  }
};

export default PrivateRoute;
