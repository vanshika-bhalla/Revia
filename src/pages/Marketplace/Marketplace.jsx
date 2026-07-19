import "./Marketplace.css";
import logo from "../../assets/images/logo.png";

import {
  FaHome,
  FaStore,
  FaPlusCircle,
  FaHeart,
  FaBell,
  FaUser,
  FaSearch,
  FaEnvelope,
} from "react-icons/fa";
import { NavLink } from "react-router-dom";

export function Marketplace() {
  return (
    <div className="marketplace-container">

      <aside className="marketplace-sidebar">

        <div className="marketplace-brand">
           <NavLink to="/" className="marketplace-brand">
           <img
            className="marketplace-logo"
            src={logo}
            alt="CampusConnect"
          />
          <h2>CampusConnect</h2>
          </NavLink>
          
        </div>

        <ul className="marketplace-menu">
          <li>
            <FaHome />
            <span>Dashboard</span>
          </li>

          <li>
            <FaStore />
            <span>Marketplace</span>
          </li>

          <li>
            <FaPlusCircle />
            <span>Sell Product</span>
          </li>

          <li>
            <FaHeart />
            <span>Wishlist</span>
          </li>

          <li>
            <FaEnvelope />
            <span>Messages</span>
          </li>

          <li>
            <FaBell />
            <span>Notifications</span>
          </li>

          <li>
            <FaUser />
            <span>Profile</span>
          </li>
        </ul>

      </aside>

      {/* Main Section */}
      <div className="marketplace-main">

        {/* Top Navbar */}
        <header className="marketplace-topbar">

          <div className="marketplace-search">
            <FaSearch className="search-icon" />

            <input
              type="text"
              placeholder="Search products..."
            />
          </div>

          <div className="marketplace-icons">
            <FaEnvelope />
            <FaBell />
            <FaUser />
          </div>

        </header>

   

      </div>

    </div>
  );
}