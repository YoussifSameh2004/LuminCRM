import React, { useState } from "react";
import { register } from "../api";
import { useDispatch } from "react-redux";
import { setCredentials } from "../slice";
import { useNavigate, Link } from "react-router-dom";

export default function RegisterForm() {
  const [fullName, setFullName] = useState("");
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
    <form
      onSubmit={handleSubmit}
      style={{ maxWidth: 400, margin: "80px auto" }}
    >
      <h2>Register</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}

      <div style={{ marginBottom: 8 }}>
        <label>Full name</label>
        <input
          type="text"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          required
          style={{ width: "100%" }}
        />
      </div>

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
        {loading ? "Creating account..." : "Register"}
      </button>

      <p style={{ marginTop: 12 }}>
        Already have an account?{" "}
        <Link to="/login">Login</Link>
      </p>
    </form>
  );
}
