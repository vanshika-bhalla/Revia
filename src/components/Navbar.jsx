import './Navbar.css';
import logo from '../assets/images/logo.png';

function Navbar() {
  return (
    <nav className="navbar">
        <div className="logo">
            <img src={logo} alt="CampusConnect logo" />
            <h2>CampusConnect</h2>
        </div>
        <ul className='nav-links'>
            <li><a href="#Features" >Features</a></li>
            <li><a href="#How-it-Works">How it Works</a></li>
            <li><a href="#FAQ" >FAQ</a></li> 
        </ul>
        <button className="btn">Get Started</button>
    </nav>
  );
}

export default Navbar;