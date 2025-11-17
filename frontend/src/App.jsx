import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./compontents/ProtectedRouter";
import Sidebar from "./compontents/Sidebar";
import Navbar from "./compontents/Navbar";
import Dashboard from "./page/Dashboard";
import CategoryPage from "./page/CategoryPage";
import BudgetPage from "./page/budgetsPage";
import ExpensePage from "./page/ExpensePage";
import AuthPages from "./compontents/Auth";

function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen">
        <Sidebar /> {/* Sidebar on the left */}
        <div className="flex-1 flex flex-col">
          <Navbar /> {/* Navbar on top */}
          <main className="flex-1 p-6 overflow-y-auto">
            <Routes>
              <Route path="/auth" element={<AuthPages />} />

              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/categories"
                element={
                  <ProtectedRoute>
                    <CategoryPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/budgets"
                element={
                  <ProtectedRoute>
                    <BudgetPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/expenses"
                element={
                  <ProtectedRoute>
                    <ExpensePage />
                  </ProtectedRoute>
                }
              />
              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
