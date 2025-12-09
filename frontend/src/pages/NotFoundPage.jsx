import React from "react";
import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div style={{ padding: 32 }}>
      <h2>404 - Not Found</h2>
      <Link to="/dashboard">Go to dashboard</Link>
    </div>
  );
}
