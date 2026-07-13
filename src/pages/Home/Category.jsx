import "./Category.css";
import { categories } from "../../data/categories";
export function Category() {
  return (
    <>
      <section className="category-section">
        <p className="subheading">Explore</p>
        <p className="category-heading">Categories</p>
        <p className="title">
          Everything a student needs - sorted for how you actually search
        </p>

        <div className="category-container">
          {categories.map((item) => {
            const Icon = item.icon;

            return (
              <div className="category-card" key={item.id}>
                <div className="category-icon">
                  <Icon />
                </div>

                <p className="category-name">{item.name}</p>
                <p>{item.listings} Listings</p>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
