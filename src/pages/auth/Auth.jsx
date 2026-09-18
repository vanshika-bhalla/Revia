import "./Auth.css";
import { NavLink } from "react-router";
import mark from "../../assets/images/mark.svg";
import { ThemeToggle } from "../../components/ThemeToggle/ThemeToggle";

export function Auth() {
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
        <p className="auth-subtitle">Buy and sell with verified students only</p>

        <form onSubmit={(e) => e.preventDefault()}>
          <label>College Email</label>
          <input type="email" placeholder="abc@mitsgwl.ac.in" />

          <label>Password</label>
          <input type="password" placeholder="Enter your password" />

          <button type="submit" className="login-btn">Login</button>
        </form>

        <div className="auth-divider"><span>or</span></div>

        <p className="signup-text">
          Don't have an account?
          <NavLink to="/sign" className="signup-link">Sign up</NavLink>
        </p>
      </div>

      <p className="auth-footnote">Verified with your official college email address</p>
    </div>
  );
}