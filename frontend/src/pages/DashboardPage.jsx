import React from "react";
import { useAuth } from "../hooks/useAuth";
import { Link } from "react-router-dom";

export default function DashboardPage() {
  const { user, logout } = useAuth();

  return (
    <div style={{ padding: 32 }}>
      <h1>Dashboard</h1>
      {user && (
        <>
          <p>
            Welcome, <strong>{user.full_name || user.fullName || user.email}</strong>
          </p>
          <div style={{ marginTop: 16 }}>
            <Link to="/users">Go to Users page</Link>
          </div>
        </>
      )}
      <button onClick={logout} style={{ marginTop: 16 }}>Logout</button>
    </div>
  );
}
