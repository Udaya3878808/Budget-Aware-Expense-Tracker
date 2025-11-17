import React, { useState, useEffect } from "react";
import { useBudgets } from "../context/budgetsContext";
import { useCategories } from "../context/CategoryContext";
import toast from "react-hot-toast";

export const BudgetPage = () => {
  const {
    budgets,
    month,
    fetchBudgets,
    createBudget,
    updateBudget,
    deleteBudget,
  } = useBudgets();

  const { categories, fetchCategories } = useCategories();

  const [form, setForm] = useState({
    categoryId: "",
    limit: "",
    month: "",
  });

  const [editId, setEditId] = useState(null);

  
  useEffect(() => {
    fetchCategories();
  }, []);

  
  const handleMonthChange = (e) => {
    const selectedMonth = e.target.value;
    setForm((prev) => ({ ...prev, month: selectedMonth }));
    if (selectedMonth) fetchBudgets(selectedMonth);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.categoryId || !form.limit || !form.month) {
      return toast.error("Please fill all fields");
    }

    if (editId) {
      updateBudget(editId, { limit: form.limit });
      setEditId(null);
    } else {
      createBudget(form);
    }

    setForm({ categoryId: "", limit: "", month: form.month });
  };

  const handleEdit = (b) => {
    setForm({
      categoryId: b.categoryId,
      limit: b.limit,
      month: month,
    });
    setEditId(b.budgetId);
  };

  const handleDelete = (id) => {
    deleteBudget(id);
  };

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Budgets</h1>

      {/* Month Selector */}
      <div className="mb-6">
        <label className="font-bold">Select Month:</label>
        <input
          type="month"
          value={form.month}
          onChange={handleMonthChange}
          className="border p-2 rounded ml-2"
        />
      </div>

      {/* Budget Form */}
      <form onSubmit={handleSubmit} className="flex gap-2 flex-wrap mb-6">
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
          placeholder="Budget Limit"
          value={form.limit}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, limit: e.target.value }))
          }
          className="border p-2 rounded w-32"
        />

        <button
          type="submit"
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          {editId ? "Update" : "Create"}
        </button>
      </form>

      {/* Budget Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded shadow">
          <thead className="bg-gray-100">
            <tr>
              <th className="py-2 px-4">Category</th>
              <th className="py-2 px-4">Limit</th>
              <th className="py-2 px-4">Month</th>
              <th className="py-2 px-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {budgets.map((b) => (
              <tr key={b.categoryId} className="border-b">
                <td className="py-2 px-4">{b.name}</td>
                <td className="py-2 px-4">{b.limit}</td>
                <td className="py-2 px-4">{month}</td>
                <td className="py-2 px-4 flex gap-2">
                  {b.budgetId ? (
                    <>
                      <button
                        className="text-blue-600"
                        onClick={() => handleEdit(b)}
                      >
                        Edit
                      </button>
                      <button
                        className="text-red-600"
                        onClick={() => handleDelete(b.budgetId)}
                      >
                        Delete
                      </button>
                    </>
                  ) : (
                    <span className="text-gray-500">No Budget</span>
                  )}
                </td>
              </tr>
            ))}

            {budgets.length === 0 && (
              <tr>
                <td colSpan="4" className="text-center py-4">
                  Select month to view budgets
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BudgetPage;
