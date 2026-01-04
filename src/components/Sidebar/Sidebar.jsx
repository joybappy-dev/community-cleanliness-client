import React, { use } from "react";
import { IoMdClose } from "react-icons/io";
import { CiLogout } from "react-icons/ci";
import AuthContext from "../AuthContext";
import toast from "react-hot-toast";
import { Link } from "react-router";
import Button from "../Button/Button";

const Sidebar = ({ open, setOpen, links }) => {
  const { user, signOutUser } = use(AuthContext);

  const handleSignOut = () => {
    signOutUser()
      .then(() => {
        toast.success("Logged Out");
        setOpen(false);
      })
      .catch((error) => {
        toast.error(error.message);
      });
  };

  // Close sidebar handler
  const closeSidebar = () => {
    setOpen(false);
  };

  return (
    <>
      {/* Backdrop Overlay - Only show when open */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={closeSidebar}
        />
      )}

      {/* Sidebar Panel */}
      <div
        className={`fixed top-0 right-0 h-full w-80 bg-base-100 shadow-2xl transform transition-transform duration-300 ease-in-out z-50 md:hidden ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="h-full flex flex-col p-6">
          {/* Header with Close Button */}
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-primary">Menu</h2>
            <button
              onClick={closeSidebar}
              className="btn btn-ghost btn-sm btn-circle"
              aria-label="Close menu"
            >
              <IoMdClose size={24} />
            </button>
          </div>

          {/* User Profile Section */}
          {user && (
            <div className="flex items-center gap-3 p-4 bg-base-200 rounded-sm mb-6">
              <div className="avatar">
                <div className="w-12 rounded-full ring-2 ring-primary ring-offset-2 ring-offset-base-100">
                  <img
                    src={user?.photoURL || "https://via.placeholder.com/150"}
                    alt="User avatar"
                  />
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-base-content truncate">
                  {user?.displayName || "User"}
                </p>
                <p className="text-xs text-base-content/70 truncate">
                  {user?.email}
                </p>
              </div>
            </div>
          )}

          {/* Navigation Links */}
          <nav className="flex-1 overflow-y-auto">
            <ul
              className="menu menu-lg w-full p-0 gap-2"
              onClick={closeSidebar} // Close on link click
            >
              {links}
            </ul>
          </nav>

          {/* Bottom Section: Theme Toggle & Logout */}
          <div className="border-t border-base-300 pt-4 space-y-4 mt-4">
            {/* Theme Toggle */}
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Theme</span>
              <label className="swap swap-rotate">
                <input
                  type="checkbox"
                  onChange={(e) => {
                    const theme = e.target.checked ? "night" : "light";
                    document.documentElement.setAttribute("data-theme", theme);
                    localStorage.setItem("theme", theme);
                  }}
                  defaultChecked={localStorage.getItem("theme") === "night"}
                />

                {/* Sun Icon */}
                <svg
                  className="swap-off h-6 w-6 fill-current text-warning"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                >
                  <path d="M5.64,17l-.71.71a1,1,0,0,0,0,1.41,1,1,0,0,0,1.41,0l.71-.71A1,1,0,0,0,5.64,17ZM5,12a1,1,0,0,0-1-1H3a1,1,0,0,0,0,2H4A1,1,0,0,0,5,12Zm7-7a1,1,0,0,0,1-1V3a1,1,0,0,0-2,0V4A1,1,0,0,0,12,5ZM5.64,7.05a1,1,0,0,0,.7.29,1,1,0,0,0,.71-.29,1,1,0,0,0,0-1.41l-.71-.71A1,1,0,0,0,4.93,6.34Zm12,.29a1,1,0,0,0,.7-.29l.71-.71a1,1,0,1,0-1.41-1.41L17,5.64a1,1,0,0,0,0,1.41A1,1,0,0,0,17.66,7.34ZM21,11H20a1,1,0,0,0,0,2h1a1,1,0,0,0,0-2Zm-9,8a1,1,0,0,0-1,1v1a1,1,0,0,0,2,0V20A1,1,0,0,0,12,19ZM18.36,17A1,1,0,0,0,17,18.36l.71.71a1,1,0,0,0,1.41,0,1,1,0,0,0,0-1.41ZM12,6.5A5.5,5.5,0,1,0,17.5,12,5.51,5.51,0,0,0,12,6.5Zm0,9A3.5,3.5,0,1,1,15.5,12,3.5,3.5,0,0,1,12,15.5Z" />
                </svg>

                {/* Moon Icon */}
                <svg
                  className="swap-on h-6 w-6 fill-current text-info"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                >
                  <path d="M21.64,13a1,1,0,0,0-1.05-.14,8.05,8.05,0,0,1-3.37.73A8.15,8.15,0,0,1,9.08,5.49a8.59,8.59,0,0,1,.25-2A1,1,0,0,0,8,2.36,10.14,10.14,0,1,0,22,14.05,1,1,0,0,0,21.64,13Zm-9.5,6.69A8.14,8.14,0,0,1,7.08,5.22v.27A10.15,10.15,0,0,0,17.22,15.63a9.79,9.79,0,0,0,2.1-.22A8.11,8.11,0,0,1,12.14,19.73Z" />
                </svg>
              </label>
            </div>

            {/* Logout Button */}
            {user && (
              <button
                onClick={handleSignOut}
                className="btn btn-error btn-outline w-full gap-2 rounded-sm"
              >
                <CiLogout size={20} />
                Logout
              </button>
            )}

            {/* Login Button (if not logged in) */}
            {!user && (
              <Link to="/login" onClick={closeSidebar}>
                <Button className="w-full">Login</Button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;