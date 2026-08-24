import './Sell.css'
import { ProductForm } from '../../components/Sell Page/ProductForm';
import { MarketplaceSidebar } from '../../components/MarketplaceSidebar/MarketplaceSidebar';
export function Sell(){
    return (
    <div className="sell-page">

      <MarketplaceSidebar />

      <div className="sell-main">
        <ProductForm />
      </div>

    </div>
    );
}