// src/api/axiosClient.js
import axios from "axios";

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
  withCredentials: true, // ALWAYS send cookies
});

export default apiClient;
