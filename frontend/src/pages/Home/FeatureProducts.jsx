import "./FeatureProducts.css";
import { NavLink, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../../api/api";

export function FeatureProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    api
      .get("/products", { params: { limit: 5 } })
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
          <div
            className="product-card"
            key={item.id}
            onClick={() => navigate(`/product/${item.id}`)}
          >
            <span className="product-punch"></span>
            {item.image_url ? (
              <img src={item.image_url} alt={item.title} className="product-image" />
            ) : (
              <div className="product-image product-no-image">No image</div>
            )}
            <span className="condition">{item.item_condition}</span>
            <p className="product-name">{item.title}</p>
            <p className="seller">Listed by {item.seller_name || "a verified student"}</p>
            <div className="price-section">
              <span className="price">₹{Number(item.price)}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}