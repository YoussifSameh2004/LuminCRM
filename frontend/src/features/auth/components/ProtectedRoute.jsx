import React from "react";
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import MainLayout from "../../../components/layout/MainLayout";

export default function ProtectedRoute({ children, allowedRoles }) {
    const { accessToken, user } = useSelector((state) => state.auth);

    if (!accessToken) {
        return <Navigate to="/login" replace />;
    }

    if (accessToken && !user) {
        console.log("ProtectedRoute: Token exists but no user, showing loading");
        // Simple loading state
        return <div style={{ padding: 20, textAlign: 'center' }}>Loading user data...</div>;
    }

    // Check if account is active
    if (user && user.is_active === false) {
        // In a real app we might redirect to a dedicated "Account Inactive" page
        // For now, let's logout or show a message. 
        // Safe implementation: redirect to login with a query param or just let the API reject calls.
        // Better: Show a "Not Authorized" or "Inactive" screen.
        return (
            <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '1rem' }}>
                <h2>Account Inactive</h2>
                <p>Please contact support to reactivate your account.</p>
                <a href="/login" onClick={() => localStorage.clear()}>Return to Login</a>
            </div>
        );
    }

    if (allowedRoles && user && !allowedRoles.includes(user.role)) {
        console.log("ProtectedRoute: User not authorized");
        return <Navigate to="/dashboard" replace />; 
    }

    // Wrap in MainLayout automatically for protected routes
    console.log("ProtectedRoute: Rendering children");
    return <>{children}</>;
}
