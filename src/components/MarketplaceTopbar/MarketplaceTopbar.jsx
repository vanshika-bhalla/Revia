import {
  FaBell,
  FaUser,
  FaSearch,
  FaEnvelope,
} from "react-icons/fa";
import { NavLink } from "react-router-dom";
import { useUnreadCount } from "../../hooks/useUnreadCount";
export function MarketplaceTopbar({ search = "", onSearch }){
  const unread = useUnreadCount();
    return (
        <header className="marketplace-topbar">
        
                  <div className="marketplace-search">
                    <input
                      type="text"
                      placeholder="Search products..."
                      value={search}
                      onChange={(e)=> onSearch && onSearch(e.target.value)}
                    />
                    <FaSearch className="search-icon" />
        
                    
                  </div>
        
                  <div className="marketplace-icons">
                    <NavLink to='/deals'>
                      <FaEnvelope />
                    </NavLink>
        
                   <NavLink to='/notifications' className="notif-link">
  <FaBell />
  {unread > 0 && <span className="notif-badge notif-badge-dot">{unread > 99 ? "99+" : unread}</span>}
</NavLink>
                    
                    <NavLink to='/profile'>
                      <FaUser />
                    </NavLink>
                  
                  </div>
        
                </header>
    );
}