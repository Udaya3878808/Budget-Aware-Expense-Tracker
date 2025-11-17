import React, { createContext, useContext, useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import {
  createBudgetApi,
  getBudgetsApi,
  updateBudgetApi,
  deleteBudgetApi,
} from "../API/budgetsApi";

const BudgetContext = createContext();

export const BudgetProvider = ({ children }) => {
  const [budgets, setBudgets] = useState([]);
  const [month, setMonth] = useState(""); 
  const fetchBudgets = async (monthParam) => {
    try {
      const res = await getBudgetsApi(monthParam);
      setBudgets(res.data.budgets);
      setMonth(res.data.month);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to load budgets");
    }
  };

  
  const createBudget = async (data) => {
    try {
      const res = await createBudgetApi(data);
      await fetchBudgets(data.month);
      toast.success("Budget created successfully");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to create budget");
    }
  };

 
  const updateBudget = async (id, data) => {
    try {
      const res = await updateBudgetApi(id, data);
      setBudgets((prev) =>
        prev.map((b) => (b.budgetId === id ? { ...b, ...res.data } : b))
      );
      toast.success("Budget updated successfully");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update budget");
    }
  };


  const deleteBudget = async (id) => {
    try {
      await deleteBudgetApi(id);
      setBudgets((prev) => prev.filter((b) => b.budgetId !== id));
      toast.success("Budget deleted successfully");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete budget");
    }
  };

  return (
    <BudgetContext.Provider
      value={{
        budgets,
        month,
        fetchBudgets,
        createBudget,
        updateBudget,
        deleteBudget,
      }}
    >
      {children}
    </BudgetContext.Provider>
  );
};


export const useBudgets = () => useContext(BudgetContext);
