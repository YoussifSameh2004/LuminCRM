import React, { useEffect, useState } from "react";
import { fetchUsers, updateUserRole, updateUserStatus } from "../features/users/api";
import { useSelector } from "react-redux";
import MainLayout from "../components/layout/MainLayout";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Badge from "../components/ui/Badge";
import Spinner from "../components/ui/Spinner";
import EditUserRoleModal from "../features/users/components/EditUserRoleModal";

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showRoleModal, setShowRoleModal] = useState(false);
  const auth = useSelector((state) => state.auth);

  const loadUsers = async () => {
    setLoading(true);
    try {
      const res = await fetchUsers();
      setUsers(res.data.users);
      setError("");
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to load users"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleRoleChange = async (userId, roleId) => {
    try {
      await updateUserRole(userId, roleId);
      await loadUsers(); // Reload users
    } catch (err) {
      alert(err.response?.data?.message || "Failed to update role");
    }
  };

  const handleStatusToggle = async (userId, currentStatus) => {
    const action = currentStatus ? "deactivate" : "activate";
    if (!window.confirm(`Are you sure you want to ${action} this user?`)) {
      return;
    }

    try {
      await updateUserStatus(userId, !currentStatus);
      await loadUsers(); // Reload users
    } catch (err) {
      alert(err.response?.data?.message || "Failed to update status");
    }
  };

  const getRoleBadgeVariant = (role) => {
    switch (role) {
      case "ADMIN":
        return "error";
      case "MANAGER":
        return "warning";
      case "SALES":
        return "primary";
      case "SUPPORT":
        return "success";
      default:
        return "gray";
    }
  };

  if (!auth.user) {
    return (
      <MainLayout>
        <div className="flex items-center justify-center" style={{ minHeight: "400px" }}>
          <Spinner size="lg" />
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="page-header">
        <h1 className="page-title">Users</h1>
        <p className="page-description">
          Manage user accounts and permissions
        </p>
      </div>

      {error && (
        <div className="mb-lg" style={{ padding: "var(--spacing-md)", backgroundColor: "var(--color-error-light)", borderRadius: "var(--radius-md)", color: "var(--color-error)" }}>
          {error}
        </div>
      )}

      <Card>
        <Card.Body style={{ padding: 0 }}>
          {loading ? (
            <div className="flex items-center justify-center p-xl">
              <Spinner size="lg" variant="primary" />
            </div>
          ) : users.length === 0 ? (
            <div className="p-xl text-center text-gray-500">
              No users found
            </div>
          ) : (
            <div style={{ overflowX: "auto" }}>
              <table className="table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Created</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.id}>
                      <td>{user.id}</td>
                      <td className="font-medium">{user.full_name}</td>
                      <td>{user.email}</td>
                      <td>
                        <Badge variant={getRoleBadgeVariant(user.role)}>
                          {user.role || "N/A"}
                        </Badge>
                      </td>
                      <td>
                        <Badge variant={user.is_active ? "success" : "gray"}>
                          {user.is_active ? "Active" : "Inactive"}
                        </Badge>
                      </td>
                      <td className="text-sm text-gray-600">
                        {new Date(user.created_at).toLocaleDateString()}
                      </td>
                      <td>
                        <div className="table-actions">
                          <Button
                            size="sm"
                            variant="primary"
                            onClick={() => {
                              setSelectedUser(user);
                              setShowRoleModal(true);
                            }}
                          >
                            Change Role
                          </Button>
                          <Button
                            size="sm"
                            variant={user.is_active ? "danger" : "success"}
                            onClick={() => handleStatusToggle(user.id, user.is_active)}
                          >
                            {user.is_active ? "Deactivate" : "Activate"}
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card.Body>
      </Card>

      {selectedUser && (
        <EditUserRoleModal
          isOpen={showRoleModal}
          onClose={() => {
            setShowRoleModal(false);
            setSelectedUser(null);
          }}
          user={selectedUser}
          onSave={(roleId) => handleRoleChange(selectedUser.id, roleId)}
        />
      )}
    </MainLayout>
  );
}
