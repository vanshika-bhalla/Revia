import {
  FaBell,
  FaUser,
  FaSearch,
  FaEnvelope,
} from "react-icons/fa";
import { NavLink } from "react-router-dom";

export function MarketplaceTopbar(){
    return (
        <header className="marketplace-topbar">
        
                  <div className="marketplace-search">
                    <input
                      type="text"
                      placeholder="Search products..."
                    />
                    <FaSearch className="search-icon" />
        
                    
                  </div>
        
                  <div className="marketplace-icons">
                    <NavLink to='/msg'>
                      <FaEnvelope />
                    </NavLink>
        
                    <NavLink to='/notifications'>
                      <FaBell />
                    </NavLink>
                    
                    <NavLink to='/profile'>
                      <FaUser />
                    </NavLink>
                  
                  </div>
        
                </header>
    );
}