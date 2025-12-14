import React, { useEffect, useState } from "react";
import { fetchUsers, updateUserRole, updateUserStatus } from "../features/users/api";
import { useSelector } from "react-redux";
import MainLayout from "../components/layout/MainLayout";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import EditUserRoleModal from "../features/users/components/EditUserRoleModal";
import UserDetailModal from "../features/users/components/UserDetailModal";
import InviteUserModal from "../features/users/components/InviteUserModal";
import AssignCompanyModal from "../features/users/components/AssignCompanyModal";
import RoleBadge from "../components/ui/RoleBadge";
import StatusBadge from "../components/ui/StatusBadge";
import Spinner from "../components/ui/Spinner";

import { toast } from "react-toastify";

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showRoleModal, setShowRoleModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [showAssignModal, setShowAssignModal] = useState(false);

  // Filter states
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("all"); // all, active, inactive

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
      toast.error("Failed to load users");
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
      toast.success("User role updated successfully");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update role");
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
      toast.success(`User ${action}d successfully`);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update status");
    }
  };

  // Removed getRoleBadgeVariant as it is now inside RoleBadge component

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
      <div className="page-header flex justify-between items-center">
        <div>
          <h1 className="page-title">Users</h1>
          <p className="page-description">
            Manage user accounts and permissions
          </p>
        </div>
        <Button variant="primary" onClick={() => {
          console.log("Invite User Clicked");
          setShowInviteModal(true);
        }}>
          Invite User
        </Button>
      </div>

      {error && (
        <div className="mb-lg" style={{ padding: "var(--spacing-md)", backgroundColor: "var(--color-error-light)", borderRadius: "var(--radius-md)", color: "var(--color-error)" }}>
          {error}
        </div>
      )}

      {/* Search and Filters */}
      <Card className="mb-md">
        <Card.Body>
          <div className="flex flex-wrap gap-md items-center">
            <div className="flex-1" style={{ minWidth: '200px' }}>
              <input
                type="text"
                className="form-input"
                placeholder="Search by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div style={{ minWidth: '150px' }}>
              <select
                className="form-select"
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
              >
                <option value="">All Roles</option>
                <option value="ADMIN">Admin</option>
                <option value="MANAGER">Manager</option>
                <option value="SALES">Sales</option>
                <option value="SUPPORT">Support</option>
              </select>
            </div>
            <div style={{ minWidth: '150px' }}>
              <select
                className="form-select"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>
        </Card.Body>
      </Card>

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
                    <th>Company</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Created</th>
                    <th>Last Login</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.filter(user => {
                    const lowerTerm = searchTerm.toLowerCase();
                    const matchesSearch = user.full_name.toLowerCase().includes(lowerTerm) ||
                      user.email.toLowerCase().includes(lowerTerm);
                    const matchesRole = roleFilter ? user.role === roleFilter : true;
                    const matchesStatus = statusFilter === 'all' ? true :
                      (statusFilter === 'active' ? user.is_active : !user.is_active);
                    return matchesSearch && matchesRole && matchesStatus;
                  }).map((user) => (
                    <tr key={user.id}>
                      <td>{user.id}</td>
                      <td className="font-medium">{user.full_name}</td>
                      <td>{user.email}</td>
                      <td>
                        {user.company_name ? (
                          <span className="bg-gray-100 text-gray-800 text-xs font-semibold px-2.5 py-0.5 rounded">
                            {user.company_name}
                          </span>
                        ) : (
                          <span className="text-gray-400 text-xs italic">Unassigned</span>
                        )}
                      </td>
                      <td>
                        <RoleBadge role={user.role} />
                      </td>
                      <td>
                        <StatusBadge isActive={user.is_active} />
                      </td>
                      <td className="text-sm text-gray-600">
                        {new Date(user.created_at).toLocaleDateString()}
                      </td>
                      <td className="text-sm text-gray-600">
                        {user.last_login ? new Date(user.last_login).toLocaleString() : "Never"}
                      </td>
                      <td>
                        <div className="table-actions">
                          <Button
                            size="sm"
                            variant="secondary"
                            onClick={() => {
                              setSelectedUser(user);
                              setShowDetailModal(true);
                            }}
                          >
                            View
                          </Button>
                          {/* Change Role Button Logic */}
                          {(() => {
                            const isSuperAdmin = auth.user.role === "SUPER_ADMIN";
                            const isAdmin = auth.user.role === "ADMIN";
                            const isManager = auth.user.role === "MANAGER";

                            const targetIsSuperAdmin = user.role === "SUPER_ADMIN";
                            const targetIsAdmin = user.role === "ADMIN";
                            const targetIsManager = user.role === "MANAGER";

                            let canEdit = false;
                            if (isSuperAdmin) canEdit = true;
                            else if (isAdmin && !targetIsSuperAdmin && !targetIsAdmin) canEdit = true;
                            else if (isManager && !targetIsSuperAdmin && !targetIsAdmin && !targetIsManager) canEdit = true;

                            // Requirement: Cannot assign role if user is not in a company
                            if (!user.company_id) {
                                canEdit = false;
                            }

                            if (!canEdit) return null;

                            return (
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
                            );
                          })()}
                          {auth.user.role === "SUPER_ADMIN" && (
                            <Button
                              size="sm"
                              variant="secondary"
                              onClick={() => {
                                console.log("Assign Co. Clicked", user);
                                setSelectedUser(user);
                                setShowAssignModal(true);
                              }}
                            >
                              Assign Co.
                            </Button>
                          )}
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

      {
        selectedUser && (
          <EditUserRoleModal
            isOpen={showRoleModal}
            onClose={() => {
              setShowRoleModal(false);
              setSelectedUser(null);
            }}
            user={selectedUser}
            onSave={(roleId) => handleRoleChange(selectedUser.id, roleId)}
          />
        )
      }

      {
        selectedUser && (
          <UserDetailModal
            isOpen={showDetailModal}
            onClose={() => {
              setShowDetailModal(false);
              setSelectedUser(null);
            }}
            user={selectedUser}
          />
        )
      }

      {
        showInviteModal && (
          <InviteUserModal
            onClose={() => setShowInviteModal(false)}
            onSuccess={() => {
              loadUsers();
              setShowInviteModal(false);
            }}
          />
        )
      }

      {
        showAssignModal && selectedUser && (
          <AssignCompanyModal
            user={selectedUser}
            onClose={() => {
              setShowAssignModal(false);
              setSelectedUser(null);
            }}
            onSuccess={() => {
              loadUsers();
              setShowAssignModal(false);
              setSelectedUser(null);
            }}
          />
        )
      }
    </MainLayout >
  );
}
