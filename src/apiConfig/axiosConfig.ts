import axios, { AxiosError, AxiosHeaders, type AxiosRequestConfig } from "axios";

const api = axios.create({
  baseURL: 'http://localhost:8080/api',
  timeout: 5000,
});

// Fake delay
const sleep = (ms: number) => new Promise(res => setTimeout(res, ms));

// Lấy token
const getToken = () => localStorage.getItem("access_token");
const setToken = (token: string) => localStorage.setItem("access_token", token);

let isRefreshing = false;
let failedQueue: any[] = [];

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach((p) => {
    if (error) p.reject(error);
    else p.resolve(token);
  });
  failedQueue = [];
};

// ✅ Request interceptor
api.interceptors.request.use(
  (config) => {
    if (!config.headers) config.headers = new AxiosHeaders();  // đảm bảo headers không undefined
    const token = getToken();
    if (token)  config.headers.set("Authorization", `Bearer ${token}`);
    return config;
  },
  (error) => Promise.reject(error)
);

// ✅ Response interceptor
api.interceptors.response.use(
  async (response) => {
    await sleep(1000); // ⏳ delay 1s
    return response;
  },
  async (error: AxiosError & { config?: AxiosRequestConfig & { _retry?: boolean } }) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && originalRequest && !originalRequest._retry) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        }).then((token) => {
          if (originalRequest.headers) originalRequest.headers["Authorization"] = `Bearer ${token}`;
          return api(originalRequest);
        });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const refreshToken = localStorage.getItem("refresh_token");
        const res = await axios.post(`/auth/refresh`, { refreshToken });
        const newToken = res.data.accessToken;
        setToken(newToken);
        api.defaults.headers.common["Authorization"] = `Bearer ${newToken}`;
        processQueue(null, newToken);
        return api(originalRequest);
      } catch (err) {
        processQueue(err, null);
        return Promise.reject(err);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);

export default api;
