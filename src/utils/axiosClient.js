import axios from "axios";

// BASE URL must NOT end with a trailing slash
const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL, // Example: http://localhost:5000/api
});

// 🔥 Automatically attach correct tokens
axiosClient.interceptors.request.use((config) => {
  const userToken = localStorage.getItem("thatway_token");
  const adminToken = localStorage.getItem("thatway_admin_token");

  // Admin routes → always use admin token
  if (config.url.startsWith("/admin")) {
    if (adminToken) {
      config.headers.Authorization = `Bearer ${adminToken}`;
    }
  } 
  // Normal user routes → use user token
  else {
    if (userToken) {
      config.headers.Authorization = `Bearer ${userToken}`;
    }
  }

  return config;
});

export default axiosClient;
