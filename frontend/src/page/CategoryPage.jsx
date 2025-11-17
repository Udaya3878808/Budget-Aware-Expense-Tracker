import React, { useState } from "react";
import { useCategories } from "../context/CategoryContext";


export const CategoryPage = () => {
  const { categories, createCategory, updateCategory, deleteCategory } =
    useCategories();

  const [name, setName] = useState("");
  const [color, setColor] = useState("#5B21B6");
  const [editId, setEditId] = useState(null);

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      return;
    }

    if (editId) {
      updateCategory(editId, { name, color });
      setEditId(null);
    } else {
      createCategory({ name, color });
     
    }

    setName("");
    setColor("#5B21B6");
  };

  // Handle edit
  const handleEdit = (cat) => {
    setName(cat.name);
    setColor(cat.color);
    setEditId(cat._id);
  };

  // Handle delete (simple delete + toast)
  const handleDelete = (id) => {
    deleteCategory(id);
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Manage Categories</h1>

      {/* Form */}
      <form onSubmit={handleSubmit} className="mb-6 flex gap-2 items-center">
        <input
          type="text"
          placeholder="Category Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 rounded flex-1"
        />

        <input
          type="color"
          value={color}
          onChange={(e) => setColor(e.target.value)}
          className="w-12 h-12 p-0 border rounded"
        />

        <button
          type="submit"
          className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
        >
          {editId ? "Update" : "Create"}
        </button>
      </form>

      {/* Categories List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {categories.length > 0 ? (
          categories.map((cat) => (
            <div
              key={cat._id}
              className="flex justify-between items-center p-4 border rounded shadow-sm"
            >
              <div className="flex items-center gap-2">
                <span
                  className="w-6 h-6 rounded-full"
                  style={{ backgroundColor: cat.color }}
                ></span>
                <span className="font-medium">{cat.name}</span>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(cat)}
                  className="text-blue-600 hover:underline"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(cat._id)}
                  className="text-red-600 hover:underline"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        ) : (
          <p>No categories found.</p>
        )}
      </div>
    </div>
  );
};

export default CategoryPage;
