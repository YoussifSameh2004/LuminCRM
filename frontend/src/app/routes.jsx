import React from "react";
import LoginPage from "../features/auth/pages/LoginPage";
import RegisterPage from "../features/auth/pages/RegisterPage";
import RequestResetPage from "../features/auth/pages/RequestResetPage";
import ResetPasswordPage from "../features/auth/pages/ResetPasswordPage";
import DashboardPage from "../pages/DashboardPage";
import UsersPage from "../pages/UsersPage";
import ProfilePage from "../pages/ProfilePage";
import NotFoundPage from "../features/auth/pages/NotFoundPage";
import CompaniesPage from "../pages/Companies/Companies";
import InvitationPage from "../pages/InvitationPage";
import PendingApprovalPage from "../pages/PendingApprovalPage";

export const routes = [
    // Public Routes
    {
        path: "/login",
        element: <LoginPage />,
        protected: false,
    },
    {
        path: "/register",
        element: <RegisterPage />,
        protected: false,
    },
    {
        path: "/request-reset",
        element: <RequestResetPage />,
        protected: false,
    },
    {
        path: "/reset-password",
        element: <ResetPasswordPage />,
        protected: false,
    },

    // Protected Routes
    {
        path: "/dashboard",
        element: <DashboardPage />,
        protected: true,
        roles: ["ADMIN", "MANAGER", "SALES", "SUPPORT", "SUPER_ADMIN"],
        title: "Dashboard",
    },
    {
        path: "/profile",
        element: <ProfilePage />,
        protected: true,
        roles: [],
        title: "My Profile",
    },
    {
        path: "/users",
        element: <UsersPage />,
        protected: true,
        roles: ["ADMIN", "SUPER_ADMIN"],
        title: "Users",
    },
    {
        path: "/companies",
        element: <CompaniesPage />,
        protected: true,
        roles: ["SUPER_ADMIN"],
        title: "Companies",
    },
    {
        path: "/pending-approval",
        element: <PendingApprovalPage />,
        protected: true,
        roles: [], // Accessible to all authenticated (even if no role)
        title: "Pending Approval",
    },

    // Future Placeholders (can be replaced with real pages later)
    {
        path: "/leads",
        element: <div className="p-xl">Leads Module Coming Soon</div>, // Placeholder
        protected: true,
        roles: ["ADMIN", "MANAGER", "SALES"],
        title: "Leads",
    },
    {
        path: "/deals",
        element: <div className="p-xl">Deals Module Coming Soon</div>, // Placeholder
        protected: true,
        roles: ["ADMIN", "MANAGER", "SALES"],
        title: "Deals",
    },
    {
        path: "/contacts",
        element: <div className="p-xl">Contacts Module Coming Soon</div>, // Placeholder
        protected: true,
        roles: ["ADMIN", "MANAGER", "SALES", "SUPPORT"],
        title: "Contacts",
    },

    // Fallback
    {
        path: "*",
        element: <NotFoundPage />,
        protected: false,
    },
];
