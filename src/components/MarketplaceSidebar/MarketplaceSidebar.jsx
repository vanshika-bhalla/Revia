import logo from '../../assets/images/logo.png'
import { NavLink } from "react-router-dom";
import {
  FaStore,
  FaPlusCircle,
  FaBell,
  FaUser,
  FaEnvelope,
} from "react-icons/fa";

export function MarketplaceSidebar(){
    return (
        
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
    );
}