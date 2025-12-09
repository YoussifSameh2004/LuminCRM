import React, { useState } from "react";
import { register } from "../api";
import { useDispatch } from "react-redux";
import { setCredentials } from "../slice";
import { useNavigate, Link } from "react-router-dom";
import Input from "../../../components/ui/Input";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";

export default function RegisterForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const validate = () => {
    const newErrors = {};

    if (!fullName.trim()) {
      newErrors.fullName = "Full name is required";
    } else if (fullName.trim().length < 2) {
      newErrors.fullName = "Full name must be at least 2 characters";
    }

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!password) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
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

    setLoading(true);
    try {
      const res = await register({ fullName, email, password });
      const { user, accessToken } = res.data;
      dispatch(setCredentials({ user, accessToken }));
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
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
            <p className="auth-subtitle">Create your account</p>
          </div>

          <form onSubmit={handleSubmit}>
            {error && (
              <div className="mb-md" style={{ padding: "var(--spacing-md)", backgroundColor: "var(--color-error-light)", borderRadius: "var(--radius-md)", color: "var(--color-error)" }}>
                {error}
              </div>
            )}

            <Input
              label="Full Name"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              error={errors.fullName}
              required
              placeholder="Enter your full name"
            />

            <Input
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={errors.email}
              required
              placeholder="Enter your email"
            />

            <Input
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={errors.password}
              required
              placeholder="Create a password"
            />

            <Button
              type="submit"
              variant="primary"
              block
              loading={loading}
              className="mt-md"
            >
              Create Account
            </Button>

            <div className="auth-footer">
              Already have an account?{" "}
              <Link to="/login">Sign in</Link>
            </div>
          </form>
        </Card.Body>
      </Card>
    </div>
  );
}
