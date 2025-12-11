import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

export default function Sidebar() {
    const location = useLocation();
    const user = useSelector((state) => state.auth.user);
    const isSuperAdmin = user?.role === "SUPER_ADMIN";
    const isAdmin = user?.role === "ADMIN" || isSuperAdmin;

    const isActive = (path) => location.pathname === path;

    return (
        <div className="sidebar">
            <div className="sidebar-header">
                <Link to="/dashboard" className="sidebar-logo">
                    Zedny
                </Link>
            </div>

            <nav className="sidebar-nav">
                <Link
                    to="/dashboard"
                    className={`sidebar-nav-item ${isActive("/dashboard") ? "active" : ""}`}
                >
                    <span>📊</span>
                    <span>Dashboard</span>
                </Link>

                {isAdmin && (
                    <Link
                        to="/users"
                        className={`sidebar-nav-item ${isActive("/users") ? "active" : ""}`}
                    >
                        <span>👥</span>
                        <span>Users</span>
                    </Link>
                )}

                {isSuperAdmin && (
                    <Link
                        to="/companies"
                        className={`sidebar-nav-item ${isActive("/companies") ? "active" : ""}`}
                    >
                        <span>🏢</span>
                        <span>Companies</span>
                    </Link>
                )}

                <Link
                    to="/leads"
                    className={`sidebar-nav-item ${isActive("/leads") ? "active" : ""}`}
                >
                    <span>🎯</span>
                    <span>Leads</span>
                </Link>

                <Link
                    to="/contacts"
                    className={`sidebar-nav-item ${isActive("/contacts") ? "active" : ""}`}
                >
                    <span>📇</span>
                    <span>Contacts</span>
                </Link>

                <Link
                    to="/deals"
                    className={`sidebar-nav-item ${isActive("/deals") ? "active" : ""}`}
                >
                    <span>💼</span>
                    <span>Deals</span>
                </Link>
            </nav>

            <div className="sidebar-footer">
                <div className="text-xs text-gray-500">
                    v1.0.0
                </div>
            </div>
        </div>
    );
}
