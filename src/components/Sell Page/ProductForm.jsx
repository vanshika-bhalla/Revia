
export function ProductForm() {
  return (
    <form className="product-form">

      {/* Page Heading */}
      <header className="page-heading">
        <h1>Sell an Item</h1>
        <p>List your product in under a minute.</p>
      </header>

      {/* Photo Upload */}
      <div className="form-section">
        <h3>Photos</h3>
        <p>Add up to 6 clear photos of your item.</p>

        <div className="photo-upload-box">
          <p>📷 Drag & Drop photos here</p>
          <span>or</span>

          <input type="file" multiple />
        </div>
      </div>

      {/* Product Details */}
      <div className="form-section">

        <label>Product Title</label>
        <input
          id="title"
          type="text"
          placeholder="e.g. Engineering Mathematics Book"
        />

        <label>Description</label>
        <textarea
          id="description"
          placeholder="Describe your product..."
        ></textarea>
      </div>

      {/* Category & Price */}
      <div className="form-row">

        <div className="form-group">
          <label>Category</label>

          <select id="category">
            <option>Books</option>
            <option>Electronics</option>
            <option>Furniture</option>
            <option>Stationery</option>
            <option>Calculator</option>
            <option>Sports</option>
            <option>Clothing</option>
            <option>Others</option>
          </select>
        </div>

        <div className="form-group">
          <label>Price</label>

          <input
            id="price"
            type="text"
            placeholder="₹ 0"
          />
        </div>

      </div>

      {/* Condition */}
      <div className="form-section">

        <h3>Condition</h3>

        <div className="condition-options">

          <label>
            <input type="radio" name="condition" />
            New
          </label>

          <label>
            <input type="radio" name="condition" />
            Like New
          </label>

          <label>
            <input type="radio" name="condition" />
            Good
          </label>

          <label>
            <input type="radio" name="condition" />
            Fair
          </label>

        </div>

      </div>

      {/* Location */}
      <div className="form-row">

        <div className="form-group">
          <label htmlFor="department">Department</label>

          <input
            id="department"
            type="text"
            placeholder="e.g. CSE"
          />
        </div>

        <div className="form-group">
          <label htmlFor="location">Pickup Location</label>

          <input
            id="location"
            type="text"
            placeholder="Hostel / Block"
          />
        </div>

      </div>

      {/* Negotiable */}
      <div className="checkbox">

        <label>
          <input type="checkbox" />
          Price is Negotiable
        </label>

      </div>

      {/* Buttons */}
      <div className="button-group">

        <button
          type="button"
          className="cancel-btn"
        >
          Cancel
        </button>

        <button
          type="submit"
          className="publish-btn"
        >
          Publish Listing
        </button>

      </div>

    </form>
  );
}