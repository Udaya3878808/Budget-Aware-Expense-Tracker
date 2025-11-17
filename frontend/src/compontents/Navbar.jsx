import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useApp } from "../context/userContext";
import profile from "../assets/profile1.jpg"; 

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useApp();

  // Page title based on current path
  const getPageTitle = (pathname) => {
    switch (pathname) {
      case "/dashboard":
        return "Dashboard";
      case "/categories":
        return "Manage Categories";
      case "/budgets":
        return "Budgets";
      case "/expenses":
        return "Expenses";
      case "/auth":
        return "Register / Login";
      default:
        return "Expense Tracker";
    }
  };

  const handleRegisterClick = () => {
    navigate("/auth");
  };

  return (
    <nav className="bg-gray-600 p-4">
      <div className="flex justify-between items-center">

        {/* Page title */}
        <h1 className="text-white text-lg font-bold">
          {getPageTitle(location.pathname)}
        </h1>

        {/* Right side (User profile OR Sign Up) */}
        <div className="space-x-5">
          {user ? (
            <div className="flex items-center space-x-3">
              <img
                src={profile}
                alt="profile"
                className="w-9 h-9 rounded-full object-cover"
              />
              <span className="text-white font-semibold">
                {user.userName}
              </span>
            </div>
          ) : (
            <button
              onClick={handleRegisterClick}
              className="font-bold text-white text-xl hover:underline"
            >
              Sign Up
            </button>
          )}
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
