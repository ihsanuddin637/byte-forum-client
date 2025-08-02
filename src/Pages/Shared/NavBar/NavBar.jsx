import React, { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router";
import { toast, ToastContainer } from "react-toastify";
import { FcSportsMode } from "react-icons/fc";
import useAuth from "../../../Hooks/useAuth";
import Loading from "../../Loading/Loading";
import { IoHome, IoNotificationsSharp } from "react-icons/io5";
import { MdForum, MdWorkspacePremium } from "react-icons/md";
import axios from "axios";
import useRole from "../../../Hooks/useRole";

const NavBar = () => {
  const { user, logOut } = useAuth();
  const [role, isRoleLoading] = useRole();
  const [announcements, setAnnouncements] = useState([]);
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

  useEffect(() => {
    // if (user?.email) {
    axios
      .get("https://byte-forum-server.vercel.app/announcement-data")
      .then((response) => {
        setAnnouncements(response.data || []);
        console.log(response);
      })
      .catch((error) => {
        console.error("Error fetching event data:", error);
        setAnnouncements([]);
      });
    // }
  }, [axios]);

  const links = (
    <>
      <NavLink
        className={({ isActive }) =>
          isActive ? "border-b-2 font-extrabold text-[#A82400]" : ""
        }
        to="/"
      >
        <IoHome />
      </NavLink>
      <NavLink
        className={({ isActive }) =>
          isActive ? "border-b-2 font-extrabold text-[#A82400]" : ""
        }
        to="/membership"
      >
        <MdWorkspacePremium />
      </NavLink>
      <NavLink className={"dropdown dropdown-bottom"}>
        <IoNotificationsSharp className="relative" tabIndex={0} role="button" />
        <span className="absolute top-1 text-sm right-0 w-4 h-4 rounded-full bg-red-700">
          <small>
            <p className="items-center justify-center text-center text-white">
              {announcements.length}
            </p>
          </small>
        </span>
        {/* <ul
          tabIndex={0}
          className="dropdown-content menu bg-base-100 rounded-box z-1 w-96 p-2 shadow-sm"
        >
          <li>
            <a>Item 1</a>
          </li>
          <li>
            <a>Item 2</a>
          </li>
        </ul> */}
      </NavLink>
    </>
  );

  return (
    <div className="navbar bg-lime-100 shadow-sm px-0 lg:px-12">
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
        <div className="w-full hidden md:flex mx-auto">
                      <Link to='/' className="flex items-center">
                      <p><MdForum className="w-10 h-10" /></p>
                      <h2 className="font-bold text-2xl">Byte Forum</h2>
                      </Link>
                    </div>
      </div>
      <div className="navbar-center hidden lg:flex relative">
        <ul className="menu menu-horizontal px-1 gap-10 text-3xl">{links}</ul>
      </div>

      <div className="navbar-end pr-1.5">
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
