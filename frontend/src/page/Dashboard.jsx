import React, { useState, useEffect } from "react";
import { useExpenses } from "../context/ExpenseContext";

const Dashboard = () => {
  const { report, fetchMonthlyReport } = useExpenses();

  const [month, setMonth] = useState(() => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
  });

  useEffect(() => {
    if (month) fetchMonthlyReport({ month });
  }, [month]);

  // Format month to "June 2025"
  const formatMonth = (monthStr) => {
    if (!monthStr) return "";
    const [year, m] = monthStr.split("-");
    return new Date(year, m - 1).toLocaleString("default", {
      month: "long",
      year: "numeric",
    });
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">{formatMonth(month)} Report</h1>

        <input
          type="month"
          value={month}
          onChange={(e) => setMonth(e.target.value)}
          className="border p-2 rounded"
        />
      </div>

      {/* Category Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {report.length > 0 ? (
          report.map((r) => {
            const percent =
              r.limit > 0 ? Math.min((r.spent / r.limit) * 100, 100) : 0;

            return (
              <div
                key={r.categoryId}
                className="bg-white dark:bg-gray-800 shadow rounded p-4"
              >
                {/* Category name */}
                <div className="flex items-center gap-2 mb-2">
                  <span
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: r.color || "#ccc" }}
                  ></span>

                  <h2 className="font-semibold">{r.name}</h2>

                  {r.remaining < 0 && (
                    <span className="ml-auto text-xs bg-red-600 text-white px-2 py-0.5 rounded">
                      OVER BUDGET
                    </span>
                  )}
                </div>

                {/* Progress bar */}
                <div className="w-full bg-gray-200 dark:bg-gray-700 h-3 rounded mb-2 overflow-hidden">
                  <div
                    className="h-3 rounded"
                    style={{
                      width: `${percent}%`,
                      backgroundColor: percent >= 100 ? "#dc2626" : "#16a34a",
                    }}
                  ></div>
                </div>

                {/* Spent / Limit / Remaining */}
                <div className="flex justify-between text-sm">
                  <span>Spent: {r.spent}</span>
                  <span>Limit: {r.limit}</span>
                  <span
                    className={`font-semibold ${
                      r.remaining < 0 ? "text-red-600" : "text-green-600"
                    }`}
                  >
                    Remaining: {r.remaining}
                  </span>
                </div>
              </div>
            );
          })
        ) : (
          <div className="col-span-full text-center text-gray-500 py-10">
            Select a month to view report.
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
