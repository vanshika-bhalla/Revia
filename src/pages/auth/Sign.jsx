import './Auth.css';
import { NavLink } from "react-router-dom";
import mark from "../../assets/images/mark.svg";
import { ThemeToggle } from "../../components/ThemeToggle/ThemeToggle";

export function Sign() {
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

        <h1>Create your account</h1>
        <p className="auth-subtitle">Join your verified campus community</p>

        <form onSubmit={(e) => e.preventDefault()}>
          <label>Full Name</label>
          <input type="text" placeholder="Enter your full name" />

          <label>College Email</label>
          <input type="email" placeholder="abc@mitsgwl.ac.in" />

          <label>Password</label>
          <input type="password" placeholder="Create a password" />

          <label>Confirm Password</label>
          <input type="password" placeholder="Confirm password" />

          <button type="submit" className="login-btn">Create account</button>
        </form>

        <p className="signup-text">
          Already have an account?
          <NavLink to="/auth" className="signup-link">Login</NavLink>
        </p>
      </div>

      <p className="auth-footnote">We'll send a 6-digit code to your college email to verify you</p>
    </div>
  );
}