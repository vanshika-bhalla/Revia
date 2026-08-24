import axios from 'axios';
import { useState } from 'react';
export function ProductForm() {
  const [formData,setFormData] = useState({
    image:"",
    title:"",
    description:"",
    category:"",
    price:"",
    condition:"",
    department:"",
    location:"",
    negotiable:false,
  })
  const handleChange = (e) =>{
    const {name, value, type, checked} = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked:value
    });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();

    try{
      const response = await axios.post("http://localhost:3000/products",formData);
      console.log(response.data);
      alert("Product published successfully");

      setFormData({
        image:"",
        title:"",
        description:"",
        category:"",
        price:"",
        condition:"",
        department:"",
        location:"",
        negotiable:false,
      });
    }catch(err){
      console.log(err);
      alert("Failed to publish product");
    }
  };
  return (
    <form className="product-form"
    onSubmit={handleSubmit}>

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
          name="title"
          type="text"
          placeholder="e.g. Engineering Mathematics Book"
          value={formData.title}
          onChange={handleChange}
          required
        />

        <label>Description</label>
        <textarea
          id="description"
          name="description"
          placeholder="Describe your product..."
          value={formData.description}
          onChange={handleChange}
        ></textarea>
      </div>

      {/* Category & Price */}
      <div className="form-row">

        <div className="form-group">
          <label>Category</label>

          <select id="category"
          name="category"
          value={formData.category}
          onChange={handleChange}
          required>
            <option value="Books">Books</option>
            <option value="Electronics">Electronics</option>
            <option value="Furniture">Furniture</option>
            <option value="Stationery">Stationery</option>
            <option value="Calculator">Calculator</option>
            <option value="Sports">Sports</option>
            <option value="Clothing">Clothing</option>
            <option value="Others">Others</option>
          </select>
        </div>

        <div className="form-group">
          <label>Price</label>

          <input
            id="price"
            name="price"
            type="text"
            placeholder="₹ 0"
            value={formData.price}
            onChange={handleChange}
            min="0"
            required
          />
        </div>

      </div>

      {/* Condition */}
      <div className="form-section">

        <h3>Condition</h3>

        <div className="condition-options">

          <label>
            <input type="radio"
            name="condition"
            value="New"
            checked={formData.condition === "New"}
            onChange={handleChange}
            required />
            New
          </label>

          <label>
            <input type="radio"
            name="condition"
            value="Like New"
            checked={formData.condition === "Like New"}
            onChange={handleChange} />
            Like New
          </label>

          <label>
            <input type="radio"
            name="condition"
            value="Good"
            checked={formData.condition === "Good"}
            onChange={handleChange} />
            Good
          </label>

          <label>
            <input type="radio"
            name="condition"
            value="Fair"
            checked={formData.condition === "Fair"}
            onChange={handleChange} />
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
            name="department"
            type="text"
            placeholder="e.g. CSE"
            value={formData.department}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="location">Pickup Location</label>

          <input
            id="location"
            name="location"
            type="text"
            placeholder="Hostel / Block"
            value={formData.location}
            onChange={handleChange}
          />
        </div>

      </div>

      {/* Negotiable */}
      <div className="checkbox">

        <label>
          <input type="checkbox"
          name="negotiable"
          checked={formData.negotiable}
          onChange={handleChange} />
          Price is Negotiable
        </label>

      </div>

      {/* Buttons */}
      <div className="button-group">

        
        <button
          type="button"
          className="cancel-btn"
          onClick={() => {

            setFormData({
              title: "",
              description: "",
              category: "",
              price: "",
              condition: "",
              department: "",
              location: "",
              negotiable: false
            });

          }}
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