import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { useApp } from "../context/userContext";

const Sidebar = () => {
  const { logoutUser } = useApp();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logoutUser();
      navigate("/auth");
    } catch {
      toast.error("Logout failed");
    }
  };

  return (
    <aside className="w-64 bg-gray-800 text-white min-h-screen p-6 flex-shrink-0">

      {/* App Title */}
      <h1 className="text-2xl font-bold mb-6 text-center">
        Budget-Aware <br /> Expense Tracker
      </h1>

      <hr className="border-gray-600 mb-6" />

      {/* Menu Items */}
      <ul className="space-y-4 text-lg font-medium">
        <li>
          <Link
            to="/dashboard"
            className="block p-2 rounded hover:bg-gray-700 hover:text-blue-400 transition"
          >
            Dashboard
          </Link>
        </li>
        <li>
          <Link
            to="/categories"
            className="block p-2 rounded hover:bg-gray-700 hover:text-blue-400 transition"
          >
            Categories
          </Link>
        </li>
        <li>
          <Link
            to="/budgets"
            className="block p-2 rounded hover:bg-gray-700 hover:text-blue-400 transition"
          >
            Budgets
          </Link>
        </li>
        <li>
          <Link
            to="/expenses"
            className="block p-2 rounded hover:bg-gray-700 hover:text-blue-400 transition"
          >
            Expenses
          </Link>
        </li>
        <li
          onClick={handleLogout}
          className="block p-2 rounded hover:bg-gray-700 hover:text-red-400 cursor-pointer transition"
        >
          Logout
        </li>
      </ul>
    </aside>
  );
};

export default Sidebar;
