import React from "react";
import { Link } from "react-router-dom";

export default function NotFoundPage() {
    return (
        <div style={{ padding: 32 }}>
            <h2>404 - Not Found</h2>
            <p>The page you are looking for does not exist.</p>
            <Link to="/dashboard">Go to dashboard</Link>
        </div>
    );
}
