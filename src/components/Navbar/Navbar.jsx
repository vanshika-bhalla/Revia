import "./Navbar.css";
import logo from "../assets/images/logo.png";
import { NavLink } from "react-router";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <img src={logo} alt="CampusConnect logo" />
        <h2>CampusConnect</h2>
      </div>
      <ul className="nav-links">
        <li>
          <a href="#Features">Features</a>
        </li>
        <li>
          <a href="#How-it-Works">How it Works</a>
        </li>
        <li>
          <a href="#FAQ">FAQ</a>
        </li>
        <li>
          <NavLink to="/marketplace">Marketplace</NavLink>
        </li>
      </ul>
      <NavLink to="/auth" className="btn">
        Get Started
      </NavLink>
    </nav>
  );
}

export default Navbar;
