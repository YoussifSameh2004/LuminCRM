import React, { useState } from "react";
import { login } from "../api";
import { useDispatch } from "react-redux";
import { setCredentials } from "../slice";
import { useNavigate, Link } from "react-router-dom";
import Input from "../../../components/ui/Input";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const validate = () => {
    const newErrors = {};

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!password) {
      newErrors.password = "Password is required";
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
      const res = await login({ email, password });
      const { user, accessToken, refreshToken } = res.data;
      dispatch(setCredentials({ user, accessToken, refreshToken }));
      console.log("logged in before dashboard");
      navigate("/dashboard");
      console.log("logged in after dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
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
            <p className="auth-subtitle">Sign in to your account</p>
          </div>

          <form onSubmit={handleSubmit}>
            {error && (
              <div className="mb-md" style={{ padding: "var(--spacing-md)", backgroundColor: "var(--color-error-light)", borderRadius: "var(--radius-md)", color: "var(--color-error)" }}>
                {error}
              </div>
            )}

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
              placeholder="Enter your password"
            />

            <Button
              type="submit"
              variant="primary"
              block
              loading={loading}
              className="mt-md"
            >
              Sign In
            </Button>

            <div className="text-center mt-sm">
              <Link to="/request-reset" className="text-sm">
                Forgot password?
              </Link>
            </div>

            <div className="auth-footer">
              Don't have an account?{" "}
              <Link to="/register">Create one</Link>
            </div>
          </form>
        </Card.Body>
      </Card>
    </div>
  );
}
