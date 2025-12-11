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

export async function fetchLoginLogs(userId) {
  const params = userId ? { userId } : {};
  return apiClient.get("/users/login-logs", { params });
}

export async function inviteUser(data) {
  return apiClient.post("/users/invite", data);
}

export async function assignUserCompany(userId, data) {
  return apiClient.put(`/users/${userId}/assign-company`, data);
}

export const getInvitation = (token) => apiClient.get(`/users/invitations/${token}`);
export const respondToInvitation = (token, data) => apiClient.post(`/users/invitations/${token}/respond`, data);
