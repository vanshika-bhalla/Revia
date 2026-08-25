import './Sign.css';
import { NavLink } from "react-router-dom";
export function Sign() {
  return (
    <div className="signup-container">

      <h1>Create your account</h1>
      <p className="signup-subtitle">Join your verified campus community</p>

      <label>Full Name</label>
      <input type="text" placeholder="Enter your full name" />

      <label>College Email</label>
      <input type="email" placeholder="abc@mitsgwl.ac.in" />

      <label>Password</label>
      <input type="password" placeholder="Create a password" />

      <label>Confirm Password</label>
      <input type="text" placeholder="Confirm password" />

      <button className="create-btn">Create Account</button>
      <p>
        Already have an account?
        <NavLink to="/auth">Login</NavLink>
      </p>
    </div>
  );
}
