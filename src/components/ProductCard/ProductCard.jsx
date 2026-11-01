import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/api";

export function ProductCard({ search = "", category = "" }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    let active = true;

    const timer = setTimeout(() => {
      setLoading(true);

      api
        .get("/products", {
          params: {
            limit: 50,
            search: search || undefined,
            category: category || undefined,
          },
        })
        .then((res) => {
          if (!active) return;

          setProducts(res.data?.products || []);
          setFailed(false);
        })
        .catch((error) => {
          if (!active) return;

          console.error("Failed to load products:", error);
          setProducts([]);
          setFailed(true);
        })
        .finally(() => {
          if (active) setLoading(false);
        });
    }, search ? 300 : 0);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [search, category]);

  if (loading) {
    return <p className="market-empty">Loading listings…</p>;
  }

  if (failed) {
    return (
      <p className="market-empty">
        Could not load listings. Please check that the server is running.
      </p>
    );
  }

  if (products.length === 0) {
    return (
      <p className="market-empty">
        No listings found in this category yet.
      </p>
    );
  }

  return (
    <div className="market-container">
      {products.map((item) => (
        <div
          className="market-card"
          key={item.id}
          onClick={() => navigate(`/product/${item.id}`)}
        >
          {item.status === "reserved" && (
            <span className="market-badge">Reserved</span>
          )}

          {item.image_url ? (
            <img
              src={item.image_url}
              alt={item.title}
              className="market-product-image"
            />
          ) : (
            <div className="market-product-image market-no-image">
              No image
            </div>
          )}

          <p className="market-condition">{item.item_condition}</p>
          <p className="market-product-name">{item.title}</p>

          <p className="market-seller">
            By {item.seller_name || "a verified student"}
          </p>

          <div className="market-price-section">
            <span className="market-price">
              ₹{Number(item.price)}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}