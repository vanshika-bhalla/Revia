import "./Auth.css";
import { useState, useEffect } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import mark from "../../assets/images/mark.svg";
import { ThemeToggle } from "../../components/ThemeToggle/Themetoggle";
import { useAuth } from "../../context/useAuth";

export function Auth() {
   const { login, loading, switchAccount, isAuthenticated } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [error, setError] = useState(location.state?.authError || "");
  const [submitting, setSubmitting] = useState(false);
    // already logged in: no need to show the login page again
  useEffect(() => {
    if (isAuthenticated) {
      navigate("/marketplace", { replace: true });
    }
  }, [isAuthenticated, navigate]);
  // show the error once, then clear it from the router state so it
  // does not come back after a refresh
  useEffect(() => {
    if (location.state?.authError) {
      navigate(location.pathname, { replace: true, state: null });
    }
  }, [location, navigate]);

  async function handleGoogleLogin() {
    setError("");
    setSubmitting(true);

    try {
      await login();
    } catch (err) {
      setError(err?.message || "Google login start nahi hua. Please try again.");
      setSubmitting(false);
    }
  }

  return (
    <div className="auth-screen">
      <div className="auth-theme-toggle">
        <ThemeToggle />
      </div>

      <div className="auth-card">
        <NavLink to="/" className="auth-brand">
          <img src={mark} alt="" />
          <span>Revia</span>
        </NavLink>

        <h1>Welcome back</h1>
        <p className="auth-subtitle">
          Buy and sell with verified students only
        </p>

        <button
          type="button"
          className="login-btn"
          onClick={handleGoogleLogin}
          disabled={submitting || loading}
        >
          {submitting ? "Opening Google..." : "Continue with Google"}
        </button>

        {error && (
          <>
            <p className="auth-error">{error}</p>
            <button
              type="button"
              className="signup-link"
              onClick={switchAccount}
            >
              Use a different account
            </button>
          </>
        )}

        <div className="auth-divider">
          <span>Secure college login</span>
        </div>

        <p className="signup-text">
          First time here? Your account is created automatically.
        </p>
      </div>

      <p className="auth-footnote">
        Only approved college email addresses are accepted
      </p>
    </div>
  );
}