import { useState } from "react";
import { Link, Navigate } from "react-router";
import { useApp } from "../context/AppContext";
import logo from "../assets/image/logo.png";
import styles from "./AuthPage.module.css";

export default function AuthPage({ mode }) {
  const isSignup = mode === "signup";
  const { user, authenticate } = useApp();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  if (user) return <Navigate to="/" replace />;

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      await authenticate(mode, form);
    } catch (err) {
      setError(
        err.response?.data?.message || "Cannot reach the server. Try again.",
      );
      setBusy(false);
    }
  };

  return (
    <main className={styles.page}>
      <img className={styles.logo} src={logo} alt="Netflix" />
      <form className={styles.card} onSubmit={submit}>
        <h1>{isSignup ? "Sign Up" : "Sign In"}</h1>
        {error && (
          <p className={styles.error} role="alert">
            {error}
          </p>
        )}
        {isSignup && (
          <input
            name="name"
            placeholder="Name"
            aria-label="Name"
            value={form.name}
            onChange={change}
            required
          />
        )}
        <input
          name="email"
          type="email"
          placeholder="Email"
          aria-label="Email"
          value={form.email}
          onChange={change}
          required
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          aria-label="Password"
          value={form.password}
          onChange={change}
          minLength={isSignup ? 8 : undefined}
          required
        />
        <button disabled={busy}>
          {busy ? "Please wait..." : isSignup ? "Sign Up" : "Sign In"}
        </button>
        <p className={styles.switch}>
          {isSignup ? "Already have an account? " : "New to Netflix? "}
          <Link to={isSignup ? "/login" : "/signup"}>
            {isSignup ? "Sign in" : "Sign up now"}
          </Link>
        </p>
      </form>
    </main>
  );
}
