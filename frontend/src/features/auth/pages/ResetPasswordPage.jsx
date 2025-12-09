import React, { useState } from "react";
import { useSearchParams, useNavigate, Link } from "react-router-dom";
import { resetPassword } from "../api";
import Input from "../../../components/ui/Input";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";

export default function ResetPasswordPage() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const token = searchParams.get("token");

    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [errors, setErrors] = useState({});
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const validate = () => {
        const newErrors = {};

        if (!newPassword) {
            newErrors.newPassword = "Password is required";
        } else if (newPassword.length < 6) {
            newErrors.newPassword = "Password must be at least 6 characters";
        }

        if (!confirmPassword) {
            newErrors.confirmPassword = "Please confirm your password";
        } else if (newPassword !== confirmPassword) {
            newErrors.confirmPassword = "Passwords don't match";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!validate()) {
            return;
        }

        if (!token) {
            setError("Invalid reset link. Please request a new password reset.");
            return;
        }

        setLoading(true);
        try {
            await resetPassword(token, newPassword);
            alert("✅ Password reset successfully! You can now login with your new password.");
            navigate("/login");
        } catch (err) {
            setError(err.response?.data?.message || "Reset failed. The link may be expired or invalid.");
        } finally {
            setLoading(false);
        }
    };

    if (!token) {
        return (
            <div className="auth-container">
                <Card className="auth-card">
                    <Card.Body>
                        <div className="auth-header">
                            <h1 className="auth-logo">Zedny</h1>
                            <p className="auth-subtitle">Invalid Reset Link</p>
                        </div>
                        <div className="text-center">
                            <p className="mb-md">This password reset link is invalid or has expired.</p>
                            <Link to="/request-reset" className="btn btn-primary">
                                Request New Reset Link
                            </Link>
                        </div>
                    </Card.Body>
                </Card>
            </div>
        );
    }

    return (
        <div className="auth-container">
            <Card className="auth-card">
                <Card.Body>
                    <div className="auth-header">
                        <h1 className="auth-logo">Zedny</h1>
                        <p className="auth-subtitle">Create new password</p>
                    </div>

                    <form onSubmit={handleSubmit}>
                        {error && (
                            <div className="mb-md" style={{
                                padding: "var(--spacing-md)",
                                backgroundColor: "var(--color-error-light)",
                                borderRadius: "var(--radius-md)",
                                color: "var(--color-error)"
                            }}>
                                {error}
                            </div>
                        )}

                        <Input
                            label="New Password"
                            type="password"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            error={errors.newPassword}
                            required
                            placeholder="Enter new password"
                        />

                        <Input
                            label="Confirm Password"
                            type="password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            error={errors.confirmPassword}
                            required
                            placeholder="Confirm new password"
                        />

                        <Button
                            type="submit"
                            variant="primary"
                            block
                            loading={loading}
                            className="mt-md"
                        >
                            Reset Password
                        </Button>

                        <div className="auth-footer">
                            <Link to="/login">Back to Login</Link>
                        </div>
                    </form>
                </Card.Body>
            </Card>
        </div>
    );
}
