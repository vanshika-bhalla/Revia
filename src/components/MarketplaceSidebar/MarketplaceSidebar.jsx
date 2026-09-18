import mark from '../../assets/images/mark.svg'
import { NavLink } from "react-router-dom";
import {
  FaStore,
  FaPlusCircle,
  FaBell,
  FaUser,
  FaEnvelope,
} from "react-icons/fa";
import { ThemeToggle } from "../ThemeToggle/ThemeToggle";

export function MarketplaceSidebar(){
    return (
      <aside className="marketplace-sidebar">

        <NavLink to="/" className="marketplace-brand">
          <img
            className="marketplace-logo"
            src={mark}
            alt="Revia"
          />
          <h2>Revia</h2>
        </NavLink>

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

        <div className="sidebar-footer">
          <ThemeToggle />
        </div>

      </aside>
    );
}