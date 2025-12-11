import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { useAuth } from "../../hooks/useAuth";

export default function Header() {
    const [showMenu, setShowMenu] = useState(false);
    const user = useSelector((state) => state.auth.user);
    const { logout } = useAuth();

    const getInitials = (name) => {
        if (!name) return "U";
        return name
            .split(" ")
            .map((n) => n[0])
            .join("")
            .toUpperCase()
            .slice(0, 2);
    };

    return (
        <header className="header">
            <div className="header-title">
                {user?.companyName && <span className="text-sm text-gray-500 mr-2">{user.companyName} | </span>}
                Welcome back, {user?.full_name || user?.fullName || user?.email}
            </div>

            <div className="header-actions">
                <div className="user-menu">
                    <button
                        className="user-menu-button"
                        onClick={() => setShowMenu(!showMenu)}
                    >
                        <div className="user-avatar">
                            {getInitials(user?.full_name || user?.fullName || user?.email)}
                        </div>
                        <span className="text-sm font-medium">
                            {user?.full_name || user?.fullName || user?.email}
                        </span>
                    </button>

                    {showMenu && (
                        <div className="user-menu-dropdown">
                            <div className="user-menu-item" style={{ borderBottom: "1px solid var(--color-gray-200)" }}>
                                <div className="text-sm font-semibold">{user?.email}</div>
                                <div className="text-xs text-gray-500">{user?.role || "User"}</div>
                            </div>
                            <Link
                                to="/profile"
                                className="user-menu-item"
                                style={{ display: 'block', textDecoration: 'none', color: 'inherit' }}
                                onClick={() => setShowMenu(false)}
                            >
                                My Profile
                            </Link>
                            <button
                                className="user-menu-item"
                                style={{ width: "100%", textAlign: "left", background: "none", border: "none", cursor: "pointer" }}
                                onClick={() => {
                                    setShowMenu(false);
                                    logout();
                                }}
                            >
                                Logout
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}
