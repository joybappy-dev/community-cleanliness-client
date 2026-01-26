import { Link, NavLink } from "react-router";
import AuthContext from "./AuthContext";
import { use, useEffect, useState } from "react";
import Swal from "sweetalert2";
import { IoMenuOutline } from "react-icons/io5";
import Logo from "./Logo/Logo";
import Sidebar from "./Sidebar/Sidebar";
import { IoMdClose } from "react-icons/io";
import { CiLogout } from "react-icons/ci";
import Button from "./Button/Button";
import toast from "react-hot-toast";

const Navbar = () => {
  const { user, signOutUser } = use(AuthContext);
  console.log(user);
  const [open, setOpen] = useState(false);
  console.log(open);

  const handleSignOut = () => {
    signOutUser()
      .then(() => {
        toast.success("Logged Out");
      })
      .catch((error) => {
        toast.error(error.message);
      });
  };

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "light";
    document.documentElement.setAttribute("data-theme", savedTheme);
    console.log(savedTheme);
  }, []);

  const links = (
    <>
      <li>
        <NavLink to="/">Home</NavLink>
      </li>
      <li>
        <NavLink to="all-issue">All Issue</NavLink>
      </li>
      <li>
        <NavLink to="add-issue">Add Issue</NavLink>
      </li>
      <li>
        <NavLink to="my-issue">My Issue</NavLink>
      </li>
      <li>
        <NavLink to="my-contribution">My Contribution</NavLink>
      </li>
      {user && (
        <>
          <li>
            <NavLink to="dashboard">Dashboard</NavLink>
          </li>
        </>
      )}
    </>
  );
  return (
    <nav>
      {/* Top */}
      <div className="px-4 py-6 bg-base-100 border-b border-base-300">
        <div className="flex flex-row-reverse md:flex-row justify-between items-center max-w-7xl mx-auto">
          {/* menu icon */}
          <div
            onClick={() => setOpen(!open)}
            className="md:hidden cursor-pointer"
          >
            {open ? (
              <IoMdClose className="text-base-content" size={30} />
            ) : (
              <IoMenuOutline className="text-base-content" size={30} />
            )}
          </div>

          {/* Logo */}
          <Logo></Logo>

          <div className="md:flex items-center gap-4 hidden">
            <ul className="flex gap-4 font-semibold">{links}</ul>

            {/* Theme toggler */}
            <label className="swap swap-rotate">
              {/* sun icon */}

              <input
                type="checkbox"
                onChange={(e) => {
                  const theme = e.target.checked ? "night" : "light";
                  document.documentElement.setAttribute("data-theme", theme);
                  localStorage.setItem("theme", theme);
                }}
                defaultChecked={localStorage.getItem("theme") === "night"}
              />

              <svg
                className="swap-off h-6 w-6 fill-current text-warning hover:scale-110 transition-transform"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <path d="M5.64,17l-.71.71a1,1,0,0,0,0,1.41,1,1,0,0,0,1.41,0l.71-.71A1,1,0,0,0,5.64,17ZM5,12a1,1,0,0,0-1-1H3a1,1,0,0,0,0,2H4A1,1,0,0,0,5,12Zm7-7a1,1,0,0,0,1-1V3a1,1,0,0,0-2,0V4A1,1,0,0,0,12,5ZM5.64,7.05a1,1,0,0,0,.7.29,1,1,0,0,0,.71-.29,1,1,0,0,0,0-1.41l-.71-.71A1,1,0,0,0,4.93,6.34Zm12,.29a1,1,0,0,0,.7-.29l.71-.71a1,1,0,1,0-1.41-1.41L17,5.64a1,1,0,0,0,0,1.41A1,1,0,0,0,17.66,7.34ZM21,11H20a1,1,0,0,0,0,2h1a1,1,0,0,0,0-2Zm-9,8a1,1,0,0,0-1,1v1a1,1,0,0,0,2,0V20A1,1,0,0,0,12,19ZM18.36,17A1,1,0,0,0,17,18.36l.71.71a1,1,0,0,0,1.41,0,1,1,0,0,0,0-1.41ZM12,6.5A5.5,5.5,0,1,0,17.5,12,5.51,5.51,0,0,0,12,6.5Zm0,9A3.5,3.5,0,1,1,15.5,12,3.5,3.5,0,0,1,12,15.5Z" />
              </svg>

              {/* moon icon */}

              <svg
                className="swap-on h-6 w-6 fill-current text-info hover:scale-110 transition-transform"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <path d="M21.64,13a1,1,0,0,0-1.05-.14,8.05,8.05,0,0,1-3.37.73A8.15,8.15,0,0,1,9.08,5.49a8.59,8.59,0,0,1,.25-2A1,1,0,0,0,8,2.36,10.14,10.14,0,1,0,22,14.05,1,1,0,0,0,21.64,13Zm-9.5,6.69A8.14,8.14,0,0,1,7.08,5.22v.27A10.15,10.15,0,0,0,17.22,15.63a9.79,9.79,0,0,0,2.1-.22A8.11,8.11,0,0,1,12.14,19.73Z" />
              </svg>
            </label>

            <div>
              {user ? (
                <div className="dropdown dropdown-end relative">
                  <div
                    tabIndex={0}
                    role="button"
                    className="btn btn-ghost btn-circle avatar"
                  >
                    <div className="w-10 rounded-full ring-2 ring-primary ring-offset-2 ring-offset-base-100">
                      <img
                        className="rounded-full object-cover"
                        src={
                          user?.photoURL || "https://via.placeholder.com/150"
                        }
                        alt="User avatar"
                      />
                    </div>
                  </div>

                  <ul
                    tabIndex={0}
                    className="menu dropdown-content bg-base-100 rounded-sm z-1 mt-3 w-52 p-2 border border-base-300 absolute top-14"
                  >
                    <li className="menu-title">
                      <span className="text-xs truncate">{user?.email}</span>
                    </li>

                    {/* <li>
                      <Link to="/profile">Profile</Link>
                    </li> */}
                        
                    {/* <li>
                      <Link to="/profile">Profile</Link>
                    </li> */}

                    <li className="mt-2">
                      <button
                        onClick={handleSignOut}
                        className="btn btn-error btn-outline w-full rounded-sm gap-2"
                      >
                        <CiLogout size={20} />
                        Logout
                      </button>
                    </li>
                  </ul>
                </div>
              ) : (
                <Link to="/login">
                  <Button>Login</Button>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Sidebar */}
      <aside>
        <Sidebar open={open} setOpen={setOpen} links={links}></Sidebar>
      </aside>
    </nav>
  );
};

export default Navbar;
