import "./Category.css";
import { categories } from "../../data/categories";
export function Category() {
  return (
    <>
      <section className="category-section">
        <p className="section-kicker">Browse by shelf</p>
        <p className="category-heading">Find it the way you'd look for it</p>
        <p className="title">
          Five shelves cover most of what changes hands on campus each semester.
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