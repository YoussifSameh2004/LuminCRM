import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function CompanyLockedPage() {
    const { logout } = useAuth();

    // Optional: Auto logout or just clearer UI.
    // For now, let's just show the message and allowed actions (e.g. Logout).

    return (
        <div className="auth-container">
            <div className="auth-card" style={{ textAlign: 'center', background: 'white', padding: '2rem', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
                <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🔒</div>
                <h1 className="auth-logo" style={{ color: '#dc2626' }}>Access Restricted</h1>
                <p className="auth-subtitle" style={{ marginBottom: '2rem' }}>
                    Your company account has been deactivated. You cannot access the system at this time.
                </p>

                <div style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '2rem' }}>
                    If you believe this is an error, please contact your system administrator or support.
                </div>

                <button
                    onClick={logout}
                    className="auth-button"
                    style={{
                        padding: '0.75rem 1.5rem',
                        backgroundColor: '#4b5563',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontSize: '1rem',
                        fontWeight: '500'
                    }}
                >
                    Logout
                </button>
            </div>
        </div>
    );
}
