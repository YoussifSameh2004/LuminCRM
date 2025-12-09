import apiClient from "../../config/apiClient";

export async function fetchUsers() {
  return apiClient.get("/users");
}

export async function updateUserRole(userId, roleId) {
  return apiClient.patch(`/users/${userId}/role`, { roleId });
}

export async function updateUserStatus(userId, isActive) {
  return apiClient.patch(`/users/${userId}/status`, { isActive });
}

export async function updateUserProfile(userId, updates) {
  return apiClient.patch(`/users/${userId}/profile`, updates);
}
