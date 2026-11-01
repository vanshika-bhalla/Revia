import "./Navbar.css";
import { useState } from "react";
import mark from "../assets/images/mark.svg";
import { NavLink } from "react-router";
import { useAuth } from "../context/useAuth";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { ThemeToggle } from "./ThemeToggle/Themetoggle";

function Navbar() {
  const [open, setOpen] = useState(false);
  const { user } = useAuth();

  return (
    <nav className="navbar">
      <NavLink to="/" className="brand" onClick={() => setOpen(false)}>
        <img src={mark} alt="" className="brand-mark" />
        <span className="brand-name">Revia</span>
      </NavLink>

      <button
        className="nav-toggle"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? <HiX /> : <HiMenuAlt3 />}
      </button>

      <ul className={open ? "nav-links open" : "nav-links"}>
        <li>
          <a href="#Features" onClick={() => setOpen(false)}>
            Listings
          </a>
        </li>
        <li>
          <a href="#How-it-Works" onClick={() => setOpen(false)}>
            How it works
          </a>
        </li>
        <li>
          <a href="#FAQ" onClick={() => setOpen(false)}>
            FAQ
          </a>
        </li>
        <li>
          <NavLink to="/marketplace" onClick={() => setOpen(false)}>
            Marketplace
          </NavLink>
        </li>
        <li className="nav-links-cta">
          <ThemeToggle />
          {user ? (
            <NavLink
              to="/profile"
              className="btn"
              onClick={() => setOpen(false)}
            >
              {user.name.split(" ")[0]}
            </NavLink>
          ) : (
            <NavLink to="/auth" className="btn" onClick={() => setOpen(false)}>
              Get started
            </NavLink>
          )}
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
