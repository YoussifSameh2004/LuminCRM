import React from "react";
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import MainLayout from "../../../components/layout/MainLayout";

export default function ProtectedRoute({ children, allowedRoles }) {
    const { accessToken, user } = useSelector((state) => state.auth);
    // Use location to check current path (need to import useLocation)
    const location = window.location.pathname;

    if (!accessToken) {
        return <Navigate to="/login" replace />;
    }

    if (accessToken && !user) {
        return <div style={{ padding: 20, textAlign: 'center' }}>Loading user data...</div>;
    }

    if (user && user.is_active === false) {
        return (
            <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '1rem' }}>
                <h2>Account Inactive</h2>
                <p>Please contact support to reactivate your account.</p>
                <a href="/login" onClick={() => localStorage.clear()}>Return to Login</a>
            </div>
        );
    }

    // PENDING APPROVAL LOGIC
    // 1. If user has NO role, they MUST be on /pending-approval
    if (!user.role) {
        if (location !== "/pending-approval") {
            return <Navigate to="/pending-approval" replace />;
        }
        // If they are on pending-approval, render it (skip MainLayout if preferred, but component handles it)
        return <>{children}</>;
    }

    // 2. If user HAS role, they should NOT be on /pending-approval
    if (user.role && location === "/pending-approval") {
        return <Navigate to="/dashboard" replace />;
    }

    // Role-based Access Control
    // If allowedRoles is empty array [], it means "Any logged in user (with a role)"
    if (allowedRoles && allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
        console.log("ProtectedRoute: User not authorized");
        return <Navigate to="/dashboard" replace />;
    }

    // Wrap in MainLayout automatically for protected routes
    // Note: PendingApprovalPage includes MainLayout internally if needed, or we wrap here.
    return <>{children}</>;
}
