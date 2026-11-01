import { useState,useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import api, { errorMessage } from '../../api/api';

const EMPTY_FORM = {
  title:"",
  description:"",
  category:"",
  price:"",
  condition:"",
  department:"",
  location:"",
  negotiable:false,
};

export function ProductForm() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [formData,setFormData] = useState({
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
  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Please choose an image file");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError("Image must be smaller than 5 MB");
      return;
    }
    setError("");
    setImageFile(file);
    setPreview(URL.createObjectURL(file));
  };

   const clearFileInput = () => {
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const resetForm = () => {
    setFormData(EMPTY_FORM);
    setImageFile(null);
    setPreview("");
    setError("");
    clearFileInput();
  };

  const removePhoto = () => {
    setImageFile(null);
    setPreview("");
    setError("");
    clearFileInput();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!imageFile) {
      setError("Please add a photo of your item");
      return;
    }

    setSubmitting(true);
    try {
    
      const data = new FormData();
      data.append("image", imageFile);
      const upload = await api.post("/products/upload-image", data);

           const created = await api.post("/products", { ...formData, image: upload.data.imageUrl });


      navigate(
        created.data.product.review_status === "approved" ? "/marketplace" : "/profile",
        { state: { submitted: true } }
      );
    } catch (err) {
      setError(errorMessage(err, "Failed to publish product"));
    } finally {
      setSubmitting(false);
    }
  };
  return (
    <form className="product-form"
    onSubmit={handleSubmit}>


      <header className="page-heading">
        <h1>Sell an Item</h1>
        <p>List your product in under a minute.</p>
      </header>

      
      <div className="form-section">
        <h3>Photo</h3>
        <p>Add a clear photo of your item (max 5 MB).</p>

                <div className="photo-upload-box">
          {preview ? (
            <>
              <img src={preview} alt="Preview" className="photo-preview" />
              <button
                type="button"
                className="photo-remove-btn"
                onClick={removePhoto}
              >
                Remove photo
              </button>
            </>
          ) : (
            <p>📷 Choose a photo</p>
          )}

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFile}
          />
        </div>
      </div>

   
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

      
      <div className="form-row">

        <div className="form-group">
          <label>Category</label>

          <select id="category"
          name="category"
          value={formData.category}
          onChange={handleChange}
          required>
            <option value="" disabled>Select category</option>
            <option value="Books">Books</option>
            <option value="Electronics">Electronics</option>
            <option value="Calculators">Calculators</option>
            <option value="Furniture">Furniture</option>
            <option value="Hostel Items">Hostel Items</option>
            <option value="Stationery">Stationery</option>
            <option value="Others">Others</option>
          </select>
        </div>

        <div className="form-group">
          <label>Price</label>

          <input
            id="price"
            name="price"
            type="number"
            placeholder="₹ 0"
            value={formData.price}
            onChange={handleChange}
            min="0"
            required
          />
        </div>

      </div>

      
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

      
      <div className="checkbox">

        <label>
          <input type="checkbox"
          name="negotiable"
          checked={formData.negotiable}
          onChange={handleChange} />
          Price is Negotiable
        </label>

      </div>

      {error && <p className="form-error">{error}</p>}

     
      <div className="button-group">

        <button
          type="button"
          className="cancel-btn"
          onClick={resetForm}
        >
          Cancel
        </button>

        <button
          type="submit"
          className="publish-btn"
          disabled={submitting}
        >
          {submitting ? "Publishing…" : "Publish Listing"}
        </button>

      </div>

    </form>
  );
}