import './Hero.css';
export function Hero() {
  return (
    <>
      <section>
        <div className="hero">
          <h1>Buy & Sell Within Your Campus</h1>
          <p>
            CampusConnect helps students buy and sell used books, electronics,
            stationery and much more safely within their college.
          </p>
          <div className="search-box">
            <input
              type="text"
              placeholder="Search for textbooks,calculators..."
            />
            <button>Search</button>
          </div>
          <div className="hero-info">
            <span>✔ College email verified</span>
            <span>✔ Free forever for students</span>
          </div>
        </div>
      </section>
    </>
  );
}
