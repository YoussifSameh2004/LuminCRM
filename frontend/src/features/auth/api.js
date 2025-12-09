import apiClient from "../../config/apiClient";

export function register(data) {
  return apiClient.post("/auth/register", data);
}

export function login(data) {
  return apiClient.post("/auth/login", data);
}

export function fetchMe() {
  return apiClient.get("/users/me");
}
