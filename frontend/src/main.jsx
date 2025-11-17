import React from "react";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { AuthProvider } from "./context/userContext.jsx";
import { CategoryProvider } from "./context/CategoryContext.jsx";
import { BudgetProvider } from "./context/budgetsContext.jsx";
import { ExpenseProvider } from "./context/ExpenseContext.jsx";
import { Toaster } from "react-hot-toast";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <CategoryProvider>
        <BudgetProvider>
          <ExpenseProvider>
            <App />
            <Toaster position="top-right" reverseOrder={false} />
          </ExpenseProvider>
        </BudgetProvider>
      </CategoryProvider>
    </AuthProvider>
  </StrictMode>
);
