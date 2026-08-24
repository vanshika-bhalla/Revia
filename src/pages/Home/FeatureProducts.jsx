import "./FeatureProducts.css";
import { NavLink } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";

export function FeatureProducts() {
  const [products, setProducts] = useState([]);

  useEffect(()=>{
    axios
    .get("http://localhost:3000/products?limit=5")
    .then((res)=>{
      console.log(res.data);
      setProducts(res.data.products);
      
    })
    .catch((err)=>{
      console.log(err);
    });
  },[]);
  return (
    <section className="featured-products" id="Features">

      <div className="featured-heading">
        <p className="feature-heading">Featured Products</p>
        <NavLink to='/marketplace'>
          <button>View All</button>
        </NavLink>
      </div>

      <div className="products-container">

        {products.map((item) => (
          <div className="product-card" key={item.id}>

            <img
              src={item.image}
              alt={item.name}
              className="product-image"
            />

            <p className="condition">{item.condition}</p>

            <p className="product-name">{item.name}</p>

            <p className="seller">By {item.seller}</p>

            <div className="price-section">
              <span className="price">₹{item.price}</span>
            </div>

          </div>
        ))}

      </div>

    </section>
  );
}
