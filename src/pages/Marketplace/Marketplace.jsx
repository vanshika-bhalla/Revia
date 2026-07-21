import "./Marketplace.css";
import logo from "../../assets/images/logo.png";

import {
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
            <NavLink to='/marketplace'>
              <FaStore />
              <span>Marketplace</span>
            </NavLink>
          </li>

          <li>
            <NavLink to='/sell'>
              <FaPlusCircle />
              <span>Sell Product</span>
            </NavLink>
          </li>

          <li>
            <NavLink to='/wishlist'>
              <FaHeart />
              <span>Wishlist</span>
            </NavLink>
          </li>

          <li>
            <NavLink to='/msg'>
              <FaEnvelope />
              <span>Messages</span>
            </NavLink>
          </li>

          <li>
            <NavLink to='/notifications'>
              <FaBell />
              <span>Notifications</span>
            </NavLink>
          </li>

          <li>
            <NavLink to='/profile'>
              <FaUser />
              <span>Profile</span>
            </NavLink>
          </li>
        </ul>

      </aside>

      <div className="marketplace-main">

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