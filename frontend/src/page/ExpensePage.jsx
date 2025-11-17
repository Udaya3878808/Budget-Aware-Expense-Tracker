import React, { useState, useEffect } from "react";
import { useExpenses } from "../context/ExpenseContext";
import { useCategories } from "../context/CategoryContext";
import { FaPlus } from "react-icons/fa";

const ExpensePage = () => {
  const {
    expenses,
    loading,
    fetchExpenses,
    createExpense,
    updateExpense,
    deleteExpense,
  } = useExpenses();

  const { categories, fetchCategories } = useCategories();

  const [form, setForm] = useState({
    categoryId: "",
    amount: "",
    date: "",
    note: "",
  });

  const [editId, setEditId] = useState(null);
  const [filterMonth, setFilterMonth] = useState("");

  // load categories on mount
  useEffect(() => {
    fetchCategories();
  }, []);

  // fetch expenses when month changes
  useEffect(() => {
    if (filterMonth) {
      fetchExpenses({ month: filterMonth });
    }
  }, [filterMonth]);

  // handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.categoryId || !form.amount) {
      return toast.error("Please select category and amount");
    }

    if (editId) {
      updateExpense(editId, form);
      setEditId(null);
    } else {
      createExpense(form);
    }

    setForm({
      categoryId: "",
      amount: "",
      date: "",
      note: "",
    });
  };

  // edit expense load data
  const handleEdit = (exp) => {
    setEditId(exp._id);
    setForm({
      categoryId: exp.category._id,
      amount: exp.amount,
      date: exp.date?.slice(0, 10),
      note: exp.note || "",
    });
  };

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Expenses</h1>

      {/* Month Filter */}
      <div className="mb-6">
        <label className="font-semibold">Filter by Month:</label>
        <input
          type="month"
          value={filterMonth}
          onChange={(e) => setFilterMonth(e.target.value)}
          className="border p-2 rounded ml-2"
        />
      </div>

      {/* Expense Form */}
      <form onSubmit={handleSubmit} className="flex gap-2 flex-wrap mb-8">
        <select
          value={form.categoryId}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, categoryId: e.target.value }))
          }
          className="border p-2 rounded flex-1"
        >
          <option value="">Select Category</option>
          {categories.map((c) => (
            <option key={c._id} value={c._id}>
              {c.name}
            </option>
          ))}
        </select>

        <input
          type="number"
          placeholder="Amount"
          value={form.amount}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, amount: e.target.value }))
          }
          className="border p-2 rounded w-32"
        />

        <input
          type="date"
          value={form.date}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, date: e.target.value }))
          }
          className="border p-2 rounded"
        />

        <input
          type="text"
          placeholder="Note"
          value={form.note}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, note: e.target.value }))
          }
          className="border p-2 rounded flex-1"
        />

        <button
          type="submit"
          className="bg-green-600 text-white px-4 py-2 rounded flex items-center gap-2"
        >
          <FaPlus />
          {editId ? "Update" : "Add"}
        </button>
      </form>

      {/* Expense List */}
      <div className="bg-white shadow rounded p-4">
        <h2 className="text-xl font-bold mb-4">Expense List</h2>

        {loading ? (
          <p>Loading...</p>
        ) : expenses.length === 0 ? (
          <p className="text-gray-500">No expenses found</p>
        ) : (
          <table className="min-w-full">
            <thead>
              <tr className="bg-gray-100">
                <th className="py-2 px-4 text-left">Category</th>
                <th className="py-2 px-4 text-left">Amount</th>
                <th className="py-2 px-4 text-left">Date</th>
                <th className="py-2 px-4 text-left">Note</th>
                <th className="py-2 px-4 text-left">Actions</th>
              </tr>
            </thead>

            <tbody>
              {expenses.map((exp) => (
                <tr key={exp._id} className="border-b">
                  <td className="py-2 px-4 flex items-center gap-2">
                    <span
                      className="w-4 h-4 rounded-full"
                      style={{ background: exp.category?.color || "#ccc" }}
                    ></span>
                    {exp.category?.name || "No Category"}
                  </td>

                  <td className="py-2 px-4">₹{exp.amount}</td>

                  <td className="py-2 px-4">
                    {exp.date ? new Date(exp.date).toLocaleDateString() : "-"}
                  </td>

                  <td className="py-2 px-4">{exp.note || "-"}</td>

                  <td className="py-2 px-4 flex gap-3">
                    <button
                      className="text-blue-600"
                      onClick={() => handleEdit(exp)}
                    >
                      Edit
                    </button>

                    <button
                      className="text-red-600"
                      onClick={() => deleteExpense(exp._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default ExpensePage;
