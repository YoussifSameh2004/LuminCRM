import apiClient from "../../config/apiClient";

export function fetchUsers() {
  return apiClient.get("/users");
}
