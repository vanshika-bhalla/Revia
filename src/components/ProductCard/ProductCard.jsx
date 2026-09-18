import axios from "axios";
import { useState, useEffect } from 'react';

export function ProductCard(){
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(()=>{
    axios
    .get("http://localhost:3000/products?limit=20")
    .then((res)=>{
      setProducts(res.data?.products || []);
    })
    .catch(()=>{
      setProducts([]);
    })
    .finally(() => setLoading(false));
  },[]);

  if (loading) {
    return <p className="market-empty">Loading listings…</p>;
  }

  if (products.length === 0) {
    return <p className="market-empty">No listings match yet. Try a different search or check back soon.</p>;
  }

  return (
    <div className="market-container">
      {products.map((item) => (
        <div className="market-card" key={item._id || item.id}>
          <img
            src={item.image}
            alt={item.name}
            className="market-product-image"
          />
          <p className="market-condition">{item.condition}</p>
          <p className="market-product-name">{item.name}</p>
          <p className="market-seller">By {item.seller || "a verified student"}</p>
          <div className="market-price-section">
            <span className="market-price">₹{item.price}</span>
          </div>
        </div>
      ))}
    </div>
  );
}