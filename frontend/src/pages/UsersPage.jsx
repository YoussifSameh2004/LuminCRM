import React, { useEffect, useState } from "react";
import { fetchUsers } from "../features/users/api";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");
  const auth = useSelector((state) => state.auth);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetchUsers();
        setUsers(res.data.users);
      } catch (err) {
        setError(
          err.response?.data?.message || "Failed to load users"
        );
      }
    };
    load();
  }, []);

  if (!auth.user) return <p>Loading...</p>;

  return (
    <div style={{ padding: 32 }}>
      <h1>Users</h1>
      <p>
        You are logged in as{" "}
        <strong>
          {auth.user.email} ({auth.user.role || "UNKNOWN"})
        </strong>
      </p>
      {error && <p style={{ color: "red" }}>{error}</p>}

      <table border="1" cellPadding="8" style={{ marginTop: 16 }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Full name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Active</th>
            <th>Created at</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.full_name}</td>
              <td>{u.email}</td>
              <td>{u.role || "-"}</td>
              <td>{u.is_active ? "Yes" : "No"}</td>
              <td>{new Date(u.created_at).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{ marginTop: 16 }}>
        <Link to="/dashboard">Back to dashboard</Link>
      </div>
    </div>
  );
}
