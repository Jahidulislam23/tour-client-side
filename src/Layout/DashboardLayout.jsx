import React from "react";
import {
  FaUserEdit,
  FaClipboardList,
  FaTasks,
  FaUsers,
  FaTachometerAlt,
  FaPlusCircle,
} from "react-icons/fa";
import { NavLink, Outlet } from "react-router";
import { AiFillHome } from "react-icons/ai";
import { MdLibraryBooks } from "react-icons/md";
import { BsFillJournalBookmarkFill } from "react-icons/bs";
import { HiOutlineCreditCard } from "react-icons/hi";
import useUserRole from "../Hooks/useUserRole";
import Loading from "../Components/Loading/Loading";

const DashboardLayout = () => {
  const { role, roleLoading } = useUserRole();
  // console.log(role);
  if (roleLoading) {
    return <Loading />;
  }
  return (
    <div className="drawer lg:drawer-open">
      <input id="my-drawer-3" type="checkbox" className="drawer-toggle" />
      <div className="drawer-content flex flex-col ">
        {/* Page content here */}
        {/* Navbar */}
        <div className="navbar bg-base-300 w-full lg:hidden">
          <div className="flex-none ">
            <label
              htmlFor="my-drawer-3"
              aria-label="open sidebar"
              className="btn btn-square btn-ghost"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                className="inline-block h-6 w-6 stroke-current"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                ></path>
              </svg>
            </label>
          </div>
          <div className="mx-2 flex-1 px-2 lg:hidden">Dashboard</div>
        </div>
        {/* Page content here */}
        <Outlet></Outlet>
      </div>
      <div className="drawer-side">
        <label
          htmlFor="my-drawer-3"
          aria-label="close sidebar"
          className="drawer-overlay"
        ></label>
        <ul className="menu bg-base-200 text-base-content min-h-full w-80 p-4">
          {/* Sidebar content here */}

          <li>
            <NavLink
              className={({ isActive }) => (isActive ? "text-blue-500" : "")}
              to="/"
            >
              <AiFillHome className="inline mr-2 text-xl text-green-500" />
              Home
            </NavLink>
          </li>
          {!roleLoading && role !== "admin" && role !== "tour-guide" && (
            <>
              <li>
                <NavLink
                  className={({ isActive }) =>
                    isActive ? "text-blue-500" : ""
                  }
                  to="/dashboard/Manage-profile"
                >
                  <FaUserEdit className="inline mr-2 text-xl text-purple-500" />
                  Manage Profile
                </NavLink>
              </li>

              <li>
                <NavLink
                  className={({ isActive }) =>
                    isActive ? "text-blue-500" : ""
                  }
                  to="/dashboard/myBookingPage"
                >
                  <FaClipboardList className="inline mr-2 text-xl text-orange-500" />
                  Tourist Book
                </NavLink>
              </li>

              <li>
                <NavLink
                  className={({ isActive }) =>
                    isActive ? "text-blue-500" : ""
                  }
                  to="/dashboard/addStory"
                >
                  <MdLibraryBooks className="inline mr-2 text-xl text-pink-500" />
                  Add Story
                </NavLink>
              </li>
              <li>
                <NavLink
                  className={({ isActive }) =>
                    isActive ? "text-blue-500" : ""
                  }
                  to="/dashboard/manageStories"
                >
                  <BsFillJournalBookmarkFill className="inline mr-2 text-xl text-yellow-500" />
                  Manage Stories
                </NavLink>
              </li>
            </>
          )}

          {/* tour guide */}
          {!roleLoading && role === "tour-guide" && (
            <>
              <li>
                <NavLink
                  className={({ isActive }) =>
                    isActive ? "text-blue-500" : ""
                  }
                  to="/dashboard/tourGuideProfile"
                >
                  <AiFillHome className="inline-block mr-2 text-lg" />
                  Tour Guide Profile
                </NavLink>
              </li>
              <li>
                <NavLink
                  className={({ isActive }) =>
                    isActive ? "text-blue-500" : ""
                  }
                  to="/dashboard/MyAssignedTours"
                >
                  <FaTasks className="inline mr-2 text-xl text-blue-500" />
                  My Assigned Tours
                </NavLink>
              </li>
              <li>
                <NavLink
                  className={({ isActive }) =>
                    isActive ? "text-blue-500" : ""
                  }
                  to="/dashboard/addStory"
                >
                  <MdLibraryBooks className="inline mr-2 text-xl text-pink-500" />
                  Add Story
                </NavLink>
              </li>
              <li>
                <NavLink
                  className={({ isActive }) =>
                    isActive ? "text-blue-500" : ""
                  }
                  to="/dashboard/manageStories"
                >
                  <BsFillJournalBookmarkFill className="inline mr-2 text-xl text-yellow-500" />
                  Manage Stories
                </NavLink>
              </li>
            </>
          )}

          {/* admin  */}
          {!roleLoading && role === "admin" && (
            <>
              <li>
                <NavLink
                  className={({ isActive }) =>
                    isActive ? "text-blue-500" : ""
                  }
                  to="/dashboard/adminDashboard"
                >
                  <FaTachometerAlt className="text-xl text-blue-500" />
                  Admin Dashboard
                </NavLink>
              </li>
              <li>
                <NavLink
                  className={({ isActive }) =>
                    `flex items-center gap-2 px-2 py-1 ${
                      isActive ? "text-blue-500 font-semibold" : "text-gray-600"
                    }`
                  }
                  to="/dashboard/OurPackagesFrom"
                >
                  <FaPlusCircle className="text-xl text-blue-500" />
                  <span>Add Packages Form</span>
                </NavLink>
              </li>
              <li>
                <NavLink
                  className={({ isActive }) =>
                    isActive ? "text-blue-500" : ""
                  }
                  to="/dashboard/manegeUsers"
                >
                  <FaUsers className="inline mr-2 text-xl text-red-500" />
                  Manage Users
                </NavLink>
              </li>
              <li>
                <NavLink
                  className={({ isActive }) =>
                    isActive ? "text-blue-500" : ""
                  }
                  to="/dashboard/manegeCandidates"
                >
                  <FaUsers className="inline mr-2 text-xl text-red-500" />
                  Manege Candidates
                </NavLink>
              </li>

              <li>
                <NavLink
                  className={({ isActive }) =>
                    isActive ? "text-blue-500" : ""
                  }
                  to="/dashboard/paymentHistory"
                >
                  <HiOutlineCreditCard className="inline-block mr-2 text-lg text-red-500" />
                  Payment History
                </NavLink>
              </li>
            </>
          )}
        </ul>
      </div>
    </div>
  );
};

export default DashboardLayout;
