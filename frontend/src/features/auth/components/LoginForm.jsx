import React, { useState } from "react";
import { login } from "../api";
import { useDispatch } from "react-redux";
import { setCredentials } from "../slice";
import { useNavigate, Link } from "react-router-dom";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await login({ email, password });
      const { user, accessToken } = res.data;
      dispatch(setCredentials({ user, accessToken }));
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{ maxWidth: 400, margin: "80px auto" }}
    >
      <h2>Login</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}

      <div style={{ marginBottom: 8 }}>
        <label>Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{ width: "100%" }}
        />
      </div>

      <div style={{ marginBottom: 8 }}>
        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{ width: "100%" }}
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        style={{ marginTop: 12, width: "100%" }}
      >
        {loading ? "Logging in..." : "Login"}
      </button>

      <p style={{ marginTop: 12 }}>
        Don&apos;t have an account?{" "}
        <Link to="/register">Create one</Link>
      </p>
    </form>
  );
}
