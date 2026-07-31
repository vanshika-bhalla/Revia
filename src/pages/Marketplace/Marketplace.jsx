import "./Marketplace.css";
import { MarketplaceSidebar } from "../../components/MarketplaceSidebar/MarketplaceSidebar";
import { MarketplaceTopbar } from "../../components/MarketplaceTopbar/MarketplaceTopbar";
import { ProductCard } from "../../components/ProductCard/ProductCard";


export function Marketplace() {

  return (
    <div className="marketplace-container">
      <MarketplaceSidebar />

      <div className="marketplace-main">
        <MarketplaceTopbar/>
        <ProductCard />
      </div>
      

    </div>
  );
}