import axios from "axios";
import type {
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from "axios";

// Define the base URL from environment variables
const axiosInstance: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 180000, // 3 phút (180,000 ms)
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor
axiosInstance.interceptors.request.use(
  (config: AxiosRequestConfig): InternalAxiosRequestConfig => {
    // Add an Authorization token if it exists
    const token = localStorage.getItem("authToken");
    if (token) {
      config.headers = {
        ...config.headers,
        Authorization: `Bearer ${token}`,
      };
    }
    return config as InternalAxiosRequestConfig; // Type assertion to avoid type error
  },
  (error) => Promise.reject(error)
);

// Response interceptor
axiosInstance.interceptors.response.use(
  (response: AxiosResponse) => response,
  async (error) => {
    if (error.response?.status === 401) {
      const originalRequest = error.config;
      const refreshToken = localStorage.getItem("refreshToken");
      if (refreshToken && !originalRequest.__isRetry) {
        try {
          const refreshClient = axios.create({ baseURL: import.meta.env.VITE_API_BASE_URL });
          const refreshResponse = await refreshClient.post("/auth/refresh", { refreshToken });
          const newToken = refreshResponse.data?.accessToken ?? refreshResponse.data?.token;
          if (newToken) {
            localStorage.setItem("authToken", newToken);
            originalRequest.__isRetry = true;
            originalRequest.headers = {
              ...originalRequest.headers,
              Authorization: `Bearer ${newToken}`,
            };
            return axios(originalRequest);
          }
        } catch (refreshError) {
          console.log("Refresh token failed", refreshError);
          localStorage.removeItem("authToken");
          localStorage.removeItem("refreshToken");
          // Redirect to login
          if (typeof window !== 'undefined') {
            window.location.href = "/login";
          }
        }
      }
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
