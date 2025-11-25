import axios from "axios";

const api = axios.create({
  // baseURL: "http://localhost:5000/api"
  baseURL: "https://raynott-decmart-backend-4ox8.onrender.com/api"
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("raynottToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
