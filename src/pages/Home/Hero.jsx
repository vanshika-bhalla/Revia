import './Hero.css';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaSearch } from 'react-icons/fa';
import book from '../../assets/images/products/book.avif';
import calculator from '../../assets/images/products/calculator.avif';
import earphone from '../../assets/images/products/earphone.avif';

export function Hero() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  function handleSearch(e) {
    e.preventDefault();
    navigate('/marketplace', { state: { query } });
  }

  return (
    <section className="hero">
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="hero-kicker">A resale board, just for your college</p>
          <h1>
            Your seniors&rsquo; old textbooks are<br />someone&rsquo;s cheap semester.
          </h1>
          <p className="hero-text">
            List a calculator you&rsquo;ve outgrown, find a hostel chair for two hundred
            rupees, or trade notes for a lab coat &mdash; all with students from your
            own campus email.
          </p>

          <form className="search-box" onSubmit={handleSearch}>
            <FaSearch className="search-box-icon" />
            <input
              type="text"
              placeholder="Search for books, calculators, cycles..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button type="submit">Search</button>
          </form>

          <div className="hero-info">
            <span>College email verified</span>
            <span>Free, always</span>
            <span>Meet on campus</span>
          </div>
        </div>

        <div className="hero-board" aria-hidden="true">
          <div className="pin-card card-1">
            <img src={book} alt="" />
            <div className="pin-card-body">
              <p className="pin-title">DBMS Notes + Book</p>
              <p className="pin-price">₹320</p>
            </div>
            <span className="pin-dot"></span>
          </div>

          <div className="pin-card card-2">
            <img src={calculator} alt="" />
            <div className="pin-card-body">
              <p className="pin-title">fx-991 Calculator</p>
              <p className="pin-price">₹1,100</p>
            </div>
            <span className="pin-dot"></span>
          </div>

          <div className="pin-card card-3">
            <img src={earphone} alt="" />
            <div className="pin-card-body">
              <p className="pin-title">Wired Earphones</p>
              <p className="pin-price">₹220</p>
            </div>
            <span className="pin-dot"></span>
          </div>

          <span className="hero-stamp">Campus<br/>verified</span>
        </div>
      </div>
    </section>
  );
}