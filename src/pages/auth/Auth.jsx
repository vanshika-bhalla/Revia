import "./Auth.css";
import { NavLink } from "react-router";
import { FcGoogle } from "react-icons/fc";
export function Auth() {
  return (
    <>
      <div className="login-container">
        <h1>Welcome to Revia</h1>

        <p>Buy and Sell with verified students</p>

        <label>College Email</label>
        <input type="email" />

        <label>Password</label>
        <input type="password" />

        <button className="login-btn">Login</button>

        <button className="google-btn">
          <FcGoogle />
          <span>Continue with Google</span>
        </button>

        <p className="signup-text">
          Don't have an account?
          <button className="signup-btn">
            <NavLink to="/signup">
             Sign Up
             </NavLink>
           </button>
        </p>
      </div>
    </>
  );
}
