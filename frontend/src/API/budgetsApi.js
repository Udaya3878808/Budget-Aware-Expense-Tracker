import axios from "axios";

const Api = import.meta.env.VITE_API_URL;

export const createBudgetApi = (data) => {
  return axios.post(`${Api}/api/budgets`, data, {
    withCredentials: true,
    headers: {
      "Content-Type": "application/json",
    },
  });
};

export const getBudgetsApi = (month) => {
  return axios.get(`${Api}/api/budgets?month=${month}`, {
    withCredentials: true,
  });
};

export const updateBudgetApi = (id, data) => {
  return axios.put(`${Api}/api/budgets/${id}`, data, {
    withCredentials: true,
    headers: {
      "Content-Type": "application/json",
    },
  });
};

export const deleteBudgetApi = (id) => {
  return axios.delete(`${Api}/api/budgets/${id}`, {
    withCredentials: true,
  });
};
