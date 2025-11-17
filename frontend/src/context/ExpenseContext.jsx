import React, { createContext, useContext, useState } from "react";
import { toast } from "react-hot-toast";
import {
  createExpenseApi,
  listExpensesApi,
  updateExpenseApi,
  deleteExpenseApi,
  getMonthlyReportApi,
} from "../API/ExpenseApi";

const ExpenseContext = createContext();

export const ExpenseProvider = ({ children }) => {
  const [expenses, setExpenses] = useState([]);
  const [report, setReport] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchExpenses = async (params = {}) => {
    try {
      setLoading(true);
      const res = await listExpensesApi(params);
      setExpenses(res.data);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to load expenses");
    } finally {
      setLoading(false);
    }
  };

  const createExpense = async (data) => {
    try {
      const res = await createExpenseApi(data);
      toast.success("Expense added successfully");
      const month = data.date ? data.date.slice(0, 7) : undefined;
      await fetchExpenses(month ? { month } : {});
      return res.data;
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to add expense");
    }
  };

  const updateExpense = async (id, data) => {
    try {
      await updateExpenseApi(id, data);
      toast.success("Expense updated successfully");
      const month = data.date ? data.date.slice(0, 7) : undefined;
      await fetchExpenses(month ? { month } : {});
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update expense");
    }
  };

  const deleteExpense = async (id) => {
    try {
      await deleteExpenseApi(id);
      setExpenses((prev) => prev.filter((e) => e._id !== id));
      toast.success("Expense deleted successfully");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete expense");
    }
  };

  const fetchMonthlyReport = async (params) => {
    try {
      const res = await getMonthlyReportApi(params);
      setReport(res.data.report);
      return res.data;
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to load report");
    }
  };

  return (
    <ExpenseContext.Provider
      value={{
        expenses,
        report,
        loading,
        fetchExpenses,
        createExpense,
        updateExpense,
        deleteExpense,
        fetchMonthlyReport,
      }}
    >
      {children}
    </ExpenseContext.Provider>
  );
};

export const useExpenses = () => useContext(ExpenseContext);
