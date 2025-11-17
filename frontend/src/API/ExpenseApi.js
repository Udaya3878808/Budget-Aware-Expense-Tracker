import axios from "axios";

const Api = import.meta.env.VITE_API_URL;

export const createExpenseApi = (data) => {
  return axios.post(`${Api}/api/expenses`, data, {
    withCredentials: true,
    headers: {
      "Content-Type": "application/json",
    },
  });
};

export const listExpensesApi = (params) => {
  return axios.get(`${Api}/api/expenses`, {
    withCredentials: true,
    params,
  });
};

export const updateExpenseApi = (id, data) => {
  return axios.put(`${Api}/api/expenses/${id}`, data, {
    withCredentials: true,
    headers: {
      "Content-Type": "application/json",
    },
  });
};

export const deleteExpenseApi = (id) => {
  return axios.delete(`${Api}/api/expenses/${id}`, {
    withCredentials: true,
  });
};

export const getMonthlyReportApi = (params) => {
  return axios.get(`${Api}/api/reports/monthly`, {
    withCredentials: true,
    params,
  });
};
