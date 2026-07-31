import {products} from '../../data/products'

export function ProductCard(){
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