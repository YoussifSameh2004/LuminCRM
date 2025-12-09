import React, { useState } from "react";
import { Link } from "react-router-dom";
import { requestPasswordReset } from "../api";
import Input from "../../../components/ui/Input";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";

export default function RequestResetPage() {
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setMessage("");
        setLoading(true);

        try {
            const res = await requestPasswordReset(email);
            setMessage(res.data.message);
            setEmail("");
        } catch (err) {
            setError(err.response?.data?.message || "An error occurred. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <Card className="auth-card">
                <Card.Body>
                    <div className="auth-header">
                        <h1 className="auth-logo">Zedny</h1>
                        <p className="auth-subtitle">Reset your password</p>
                    </div>

                    <form onSubmit={handleSubmit}>
                        {message && (
                            <div className="mb-md" style={{
                                padding: "var(--spacing-md)",
                                backgroundColor: "var(--color-success-light)",
                                borderRadius: "var(--radius-md)",
                                color: "#065f46"
                            }}>
                                ✅ {message}
                            </div>
                        )}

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
                            label="Email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            placeholder="Enter your email address"
                        />

                        <Button
                            type="submit"
                            variant="primary"
                            block
                            loading={loading}
                            className="mt-md"
                        >
                            Send Reset Link
                        </Button>

                        <div className="auth-footer">
                            Remember your password?{" "}
                            <Link to="/login">Sign in</Link>
                        </div>
                    </form>
                </Card.Body>
            </Card>
        </div>
    );
}
