import React, { createContext, useContext, useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import {
  listCategoriesApi,
  createCategoryApi,
  updateCategoryApi,
  deleteCategoryApi,
} from "../API/CategoryApi";

const CategoryContext = createContext();

export const CategoryProvider = ({ children }) => {
  const [categories, setCategories] = useState([]);

 
  const fetchCategories = async () => {
    try {
      const res = await listCategoriesApi();
      setCategories(res.data);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to load categories");
    }
  };


  const createCategory = async (data) => {
    try {
      const res = await createCategoryApi(data);
      setCategories((prev) => [...prev, res.data]);
      toast.success("Category created successfully");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to create category");
    }
  };

  
  const updateCategory = async (id, data) => {
    try {
      const res = await updateCategoryApi(id, data);
      setCategories((prev) =>
        prev.map((cat) => (cat._id === id ? res.data : cat))
      );
      toast.success("Category updated successfully");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update category");
    }
  };

  
  const deleteCategory = async (id) => {
    try {
      await deleteCategoryApi(id);
      setCategories((prev) => prev.filter((cat) => cat._id !== id));
      toast.success("Category deleted successfully");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete category");
    }
  };

  
  useEffect(() => {
    fetchCategories();
  }, []);

  return (
    <CategoryContext.Provider
      value={{
        categories,
        fetchCategories,
        createCategory,
        updateCategory,
        deleteCategory,
      }}
    >
      {children}
    </CategoryContext.Provider>
  );
};


export const useCategories = () => useContext(CategoryContext);
