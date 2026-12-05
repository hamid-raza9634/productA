import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { Gem, LockKeyhole, Mail, ArrowRight } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { getErrorMessage } from "../services/api";

export default function Login() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (isAuthenticated) return <Navigate to="/" replace />;

  function submit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");
    login(email, password)
      .then(() => navigate("/", { replace: true }))
      .catch(err => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  }

  return (
    <div className="login-page">
      <div className="login-decoration decor-one"></div><div className="login-decoration decor-two"></div>
      <div className="login-card">
        <div className="login-brand"><div className="brand-mark large"><Gem size={26}/></div><div className="brand-name">HAMID</div><div className="brand-sub">LUXURY STORE</div></div>
        <div className="login-divider"></div>
        <div className="eyebrow center">PRIVATE ADMINISTRATION</div>
        <h1>Welcome back</h1><p className="login-intro">Sign in to manage your store.</p>
        <form onSubmit={submit} className="login-form">
          <label>Email address<div className="input-icon"><Mail size={17}/><input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="admin@example.com" required/></div></label>
          <label>Password<div className="input-icon"><LockKeyhole size={17}/><input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter your password" required/></div></label>
          {error && <div className="alert error">{error}</div>}
          <button className="button primary login-submit" disabled={loading}>{loading ? "Signing in..." : <>Sign in securely <ArrowRight size={17}/></>}</button>
        </form>
        <div className="login-foot">AUTHORISED PERSONNEL ONLY</div>
      </div>
    </div>
  );
}