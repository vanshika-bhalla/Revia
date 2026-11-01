import "./Marketplace.css";
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { MarketplaceSidebar } from "../../components/MarketplaceSidebar/MarketplaceSidebar";
import { MarketplaceTopbar } from "../../components/MarketplaceTopbar/MarketplaceTopbar";
import { ProductCard } from "../../components/ProductCard/ProductCard";
import { filterCategories } from "../../data/categories";


export function Marketplace() {
  const [search, setSearch] = useState("");
  // category lives in the URL (?category=Electronics) so home-page cards can link here
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get("category") || "";

  function pickCategory(value) {
    setSearchParams(value ? { category: value } : {});
  }

  return (
    <div className="marketplace-container">
      <MarketplaceSidebar />

      <div className="marketplace-main">
        <MarketplaceTopbar search={search} onSearch={setSearch} />

        <div className="category-filter">
          <button
            className={!category ? "active" : ""}
            onClick={() => pickCategory("")}
          >
            All
          </button>
          {filterCategories.map((name) => (
            <button
              key={name}
              className={category === name ? "active" : ""}
              onClick={() => pickCategory(name)}
            >
              {name}
            </button>
          ))}
        </div>

        <ProductCard key={category} search={search} category={category} />
      </div>

    </div>
  );
}