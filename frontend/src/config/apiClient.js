import axios from "axios";
import { store } from "../app/store";
import { setCompanyLocked } from "../features/auth/slice";

const apiClient = axios.create({
  baseURL: "http://127.0.0.1:5000/api",
  withCredentials: true,
});

apiClient.interceptors.request.use((config) => {
  const state = store.getState();
  const token = state.auth.accessToken;
  if (token) {
    // console.log("apiClient: Attaching token", token.substring(0, 10) + "...");
    config.headers.Authorization = `Bearer ${token} `;
  }
  return config;
});

let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    const originalRequest = error.config;

    // Check for company inactive 403
    if (error.response?.status === 403 && error.response?.data?.message === "Company is inactive. Access restricted.") {
      store.dispatch(setCompanyLocked(true));
      return Promise.reject(error);
    }

    if (error.response?.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        return new Promise(function (resolve, reject) {
          failedQueue.push({ resolve, reject });
        })
          .then((token) => {
            originalRequest.headers["Authorization"] = "Bearer " + token;
            return apiClient(originalRequest);
          })
          .catch((err) => {
            return Promise.reject(err);
          });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const state = store.getState();
        const refreshToken = state.auth.refreshToken;

        if (!refreshToken) {
          throw new Error("No refresh token available");
        }

        const { data } = await axios.post(
          "http://127.0.0.1:5000/api/auth/refresh",
          { refreshToken },
          { withCredentials: true }
        );

        // Update store
        store.dispatch({
          type: "auth/setCredentials",
          payload: {
            user: data.user,
            accessToken: data.accessToken,
            refreshToken: data.refreshToken
          }
        });

        processQueue(null, data.accessToken);

        originalRequest.headers["Authorization"] = "Bearer " + data.accessToken;
        return apiClient(originalRequest);
      } catch (err) {
        processQueue(err, null);
        store.dispatch({ type: "auth/logout" });
        return Promise.reject(err);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);

export default apiClient;
