import axios from "axios";

const Api = import.meta.env.VITE_API_URL;

export const listCategoriesApi = () => {
  return axios.get(`${Api}/api/categories`, {
    withCredentials: true,
  });
};

export const createCategoryApi = (data) => {
  return axios.post(`${Api}/api/categories`, data, {
    withCredentials: true,
    headers: {
      "Content-Type": "application/json",
    },
  });
};

export const updateCategoryApi = (id, data) => {
  return axios.put(`${Api}/api/categories/${id}`, data, {
    withCredentials: true,
    headers: {
      "Content-Type": "application/json",
    },
  });
};

export const deleteCategoryApi = (id) => {
  return axios.delete(`${Api}/api/categories/${id}`, {
    withCredentials: true,
  });
};
