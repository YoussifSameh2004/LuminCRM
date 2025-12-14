import React from "react";
import { useAuth } from "../../hooks/useAuth";

export default function CompanyLockOverlay() {
    const { logout } = useAuth();

    return (
        <div
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100vw',
                height: '100vh',
                backgroundColor: 'rgba(255, 255, 255, 0.4)',
                backdropFilter: 'blur(8px)',
                WebkitBackdropFilter: 'blur(8px)',
                zIndex: 9999,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                padding: '2rem'
            }}
        >
            <div style={{
                background: 'white',
                padding: '3rem',
                borderRadius: '16px',
                boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
                maxWidth: '500px',
                width: '100%'
            }}>
                <div style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>🔒</div>
                <h1 style={{
                    color: '#dc2626',
                    fontSize: '1.875rem',
                    fontWeight: 'bold',
                    marginBottom: '1rem',
                    lineHeight: '1.2'
                }}>
                    Company Inactive
                </h1>
                <p style={{
                    color: '#4b5563',
                    fontSize: '1.125rem',
                    marginBottom: '2rem',
                    lineHeight: '1.5'
                }}>
                    Your company account is currently inactive. You can view the page in the background, but interaction is disabled.
                </p>
                <p style={{
                    color: '#dc2626',
                    fontWeight: '500',
                    marginBottom: '2rem'
                }}>
                    Please contact your Super Admin to reactivate access.
                </p>

                <button
                    onClick={logout}
                    style={{
                        padding: '0.75rem 1.5rem',
                        backgroundColor: '#1f2937',
                        color: 'white',
                        border: 'none',
                        borderRadius: '0.5rem',
                        cursor: 'pointer',
                        fontSize: '1rem',
                        fontWeight: '500',
                        transition: 'background-color 0.2s'
                    }}
                    onMouseOver={(e) => e.target.style.backgroundColor = '#374151'}
                    onMouseOut={(e) => e.target.style.backgroundColor = '#1f2937'}
                >
                    Logout
                </button>
            </div>
        </div>
    );
}
