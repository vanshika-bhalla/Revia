import "./Category.css";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/api";
import { categories } from "../../data/categories";

export function Category() {
  const [counts, setCounts] = useState(null);

  useEffect(() => {
    api
      .get("/products/category-counts")
      .then((res) => setCounts(res.data?.counts || {}))
      .catch(() => setCounts(null));
  }, []);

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
            const total = counts ? counts[item.value] || 0 : null;

            return (
              <Link
                className="category-card"
                key={item.id}
                to={`/marketplace?category=${encodeURIComponent(item.value)}`}
              >
                <div className="category-icon">
                  <Icon />
                </div>

                <p className="category-name">{item.name}</p>
                <p>
                  {total === null
                    ? "\u00A0"
                    : `${total} ${total === 1 ? "Listing" : "Listings"}`}
                </p>
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}