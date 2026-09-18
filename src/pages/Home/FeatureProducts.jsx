import "./FeatureProducts.css";
import { NavLink } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";

export function FeatureProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://localhost:3000/products?limit=5")
      .then((res) => {
        setProducts(res.data?.products || []);
      })
      .catch(() => {
        setProducts([]);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="featured-products" id="Features">
      <div className="featured-heading">
        <div>
          <p className="section-kicker">Fresh off the board</p>
          <p className="feature-heading">Featured listings</p>
        </div>
        <NavLink to="/marketplace">
          <button>Browse all</button>
        </NavLink>
      </div>

      <div className="products-container">
        {loading && <p className="products-empty">Loading listings…</p>}
        {!loading && products.length === 0 && (
          <p className="products-empty">No listings yet — be the first to sell something.</p>
        )}
        {products.map((item) => (
          <div className="product-card" key={item._id || item.id}>
            <span className="product-punch"></span>
            <img src={item.image} alt={item.name} className="product-image" />
            <span className="condition">{item.condition}</span>
            <p className="product-name">{item.name}</p>
            <p className="seller">Listed by {item.seller || "a verified student"}</p>
            <div className="price-section">
              <span className="price">₹{item.price}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}