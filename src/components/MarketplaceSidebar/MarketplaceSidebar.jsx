import mark from '../../assets/images/mark.svg'
import { NavLink } from "react-router-dom";
import { useUnreadCount } from "../../hooks/useUnreadCount";
import {
  FaStore,
  FaPlusCircle,
  FaBell,
  FaUser,
  FaHandshake,
  FaUserShield,
} from "react-icons/fa";
import { ThemeToggle } from "../ThemeToggle/ThemeToggle";
import { useAuth } from "../../context/useAuth";

export function MarketplaceSidebar(){
    const { user } = useAuth();
    const unread = useUnreadCount();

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

          {user?.role !== "admin" && (
            <>
              <li>
                <NavLink to='/sell'>
                  <FaPlusCircle />
                  <span>Sell Product</span>
                </NavLink>
              </li>

              <li>
                <NavLink to='/deals'>
                  <FaHandshake />
                  <span>Deals &amp; Messages</span>
                </NavLink>
              </li>
            </>
          )}

          <li>
            <NavLink to='/notifications'>
              <FaBell />
              <span>Notifications</span>
              {unread > 0 && <span className="notif-badge">{unread > 99 ? "99+" : unread}</span>}
            </NavLink>
          </li>

          <li>
            <NavLink to='/profile'>
              <FaUser />
              <span>Profile</span>
            </NavLink>
          </li>

          {user?.role === "admin" && (
            <li>
              <NavLink to='/admin'>
                <FaUserShield />
                <span>Admin Panel</span>
              </NavLink>
            </li>
          )}
        </ul>

        <div className="sidebar-footer">
          <ThemeToggle />
        </div>

      </aside>
    );
}