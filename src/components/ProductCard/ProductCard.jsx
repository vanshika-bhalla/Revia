import axios from "axios";
import { useState,useEffect } from 'react';
export function ProductCard(){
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
           
     <div className="market-container">
      
              {products.map((item) => (
                <div className="market-card" key={item.id}>
      
                  <img
                    src={item.image}
                    alt={item.name}
                    className="market-product-image"
                  />
      
                  <p className="market-condition">{item.condition}</p>
      
                  <p className="market-product-name">{item.name}</p>
      
                  <p className="market-seller">By {item.seller}</p>
      
                  <div className="market-price-section">
                    <span className="market-price">₹{item.price}</span>
                  </div>
      
                </div>
              ))}
      
            </div>
      
    );
}