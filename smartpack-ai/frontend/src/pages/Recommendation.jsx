
import React from "react";
import "../styles/Form.css";

export default function Recommendation({ form, setForm, onSubmit }) {

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="page-content">
      <div className="page-heading">
        <h1>Food Product Details</h1>
        <p>Enter your product information to get packaging recommendations.</p>
      </div>

      <form className="form-container" onSubmit={onSubmit}>

        <h3>01. Basic Information</h3>

        <div className="form-grid">
          <label>Food Product Name *
            <input name="product" value={form.product} onChange={handleChange} placeholder="Example: Potato Chips" required />
          </label>

          <label>Food Category
            <select name="category" value={form.category} onChange={handleChange}>
              {["Snacks", "Bakery", "Dairy", "Fruits", "Vegetables", "Beverages", "Frozen Foods", "Meat & Seafood", "Grains", "Other"].map(x => <option key={x}>{x}</option>)}
            </select>
          </label>

          <label>Quantity (kg) *
            <input type="number" name="quantity" min="1" value={form.quantity} onChange={handleChange} placeholder="100" required />
          </label>

          <label>Description
            <input name="description" value={form.description} onChange={handleChange} placeholder="Product description" />
          </label>
        </div>

        <hr />

        <h3>02. Food Properties</h3>

        <div className="form-grid">
          {["moisture", "oxygen", "light", "fat"].map(field => (
            <label key={field}>
              {field.charAt(0).toUpperCase() + field.slice(1)} Level
              <select name={field} value={form[field]} onChange={handleChange}>
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </label>
          ))}
        </div>

        <hr />

        <h3>03. Storage Requirements</h3>

        <div className="form-grid">
          <label>Storage Condition
            <select name="storage" value={form.storage} onChange={handleChange}>
              <option>Normal Temperature</option>
              <option>Refrigerated Storage</option>
              <option>Frozen Storage</option>
            </select>
          </label>

          <label>Required Shelf Life
            <select name="shelfLife" value={form.shelfLife} onChange={handleChange}>
              {["3 days", "7 days", "15 days", "30 days", "3 months", "6 months", "1 year"].map(x => <option key={x}>{x}</option>)}
            </select>
          </label>

          <label>Packaging Preference
            <select name="preference" value={form.preference} onChange={handleChange}>
              <option>No Preference</option>
              <option>Flexible</option>
              <option>Rigid</option>
            </select>
          </label>
        </div>

        <button className="submit-btn" type="submit">
          Generate Recommendation →
        </button>

      </form>
    </div>
  );
}
