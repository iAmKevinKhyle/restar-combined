import axios from "axios";

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_LOCAL,
  headers: { "Content-Type": "application/json" },
});

// attach token from memory
axiosInstance.interceptors.request.use(
  (config) => {
    const token = sessionStorage.getItem("accessToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// intercept request
// axiosInstance.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     if (error.response?.status === 401) {
//         sessionStorage.clear();
//         window.location.href = "/login/inventory";
//     }
//     return Promise.reject(error);
//   }
// );

export default axiosInstance;
