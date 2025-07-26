import React from "react";
import { Link, NavLink, useNavigate } from "react-router";
import { toast, ToastContainer } from "react-toastify";
import { FcSportsMode } from "react-icons/fc";
import useAuth from "../../../Hooks/useAuth";
import useRole from "../../../Hooks/UseRole";
import Loading from "../../Loading/Loading";

const NavBar = () => {
  const { user, logOut } = useAuth();
  const [role, isRoleLoading] = useRole();
  const navigate = useNavigate();

  const handleSignOut = () => {
    logOut()
      .then(() => {
        navigate("/");
        toast.warn("Signed out successfully");
      })
      .catch((error) => {
        console.log(error);
      });
  };

  if (isRoleLoading) <Loading />;

  const links = (
    <>
      <NavLink
        className={({ isActive }) =>
          isActive ? "border-b-2 font-extrabold text-[#129ee7]" : ""
        }
        to="/"
      >
        <li>Home</li>
      </NavLink>
      <NavLink
        className={({ isActive }) =>
          isActive ? "border-b-2 font-extrabold text-[#129ee7]" : ""
        }
        to="/membership"
      >
        <li>Membership</li>
      </NavLink>
      <NavLink
        className={({ isActive }) =>
          isActive ? "border-b-2 font-extrabold text-[#129ee7]" : ""
        }
        to="/upcoming-event"
      >
        <li>Upcoming Event</li>
      </NavLink>
      <NavLink
        className={({ isActive }) =>
          isActive ? "border-b-2 font-extrabold text-[#129ee7]" : ""
        }
        to="/contact"
      >
        <li>Contact Us</li>
      </NavLink>
    </>
  );

  return (
    <div className="navbar bg-blue-50 shadow-sm px-0 lg:px-12">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            {links}
          </ul>
        </div>
        <div className="flex items-center">
          <a className="text-base lg:text-3xl text-[#129ee7] font-medium lg:font-extrabold">
            Byte Forum
          </a>
        </div>
      </div>

      <div className="navbar-end pr-1.5">
        <div className="hidden lg:flex">
          <ul className="menu menu-horizontal px-1 gap-3">{links}</ul>
        </div>

        {user ? (
          <div className="dropdown">
            <div tabIndex={0}>
              <img
                className="rounded-full w-10 h-10 border-4 border-[#129ee7]"
                src={user.photoURL || "/default-avatar.png"}
                alt="User"
              />
            </div>
            <ul
              tabIndex={0}
              className="dropdown-content menu -ml-24 bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm"
            >
              <li className="hover:bg-[#129ee7] hover:text-white">
                <span>{user.displayName}</span>
              </li>
              <li className="hover:bg-[#129ee7] hover:text-white">
                {role === "Client" ? (
                  <Link to="/dashboard/my-profile">User Dashboard</Link>
                ) : (
                  <Link to="/dashboard/admin-profile">Admin Dashboard</Link>
                )}
              </li>
              <li
                className="hover:bg-[#129ee7] hover:text-white"
                onClick={handleSignOut}
              >
                <span>Sign Out</span>
              </li>
            </ul>
          </div>
        ) : (
          <Link to="/auth/sign-in">
            <button className="relative inline-block px-4 py-2 font-medium group">
              <span className="absolute inset-0 w-full h-full transition duration-200 ease-out transform translate-x-1 translate-y-1 bg-[#129ee7] group-hover:-translate-x-0 group-hover:-translate-y-0"></span>
              <span className="absolute inset-0 w-full h-full bg-white border-2 border-[#129ee7] group-hover:bg-[#129ee7]"></span>
              <span className="relative text-black group-hover:text-white">
                Join Us
              </span>
            </button>
          </Link>
        )}
      </div>
      <ToastContainer />
    </div>
  );
};

export default NavBar;
