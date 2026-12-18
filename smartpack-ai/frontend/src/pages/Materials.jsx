
import React, { useState } from "react";

const materials = [
  { name: "PET", type: "Plastic", use: "Beverage bottles and food containers", properties: "Lightweight, transparent and good strength." },
  { name: "HDPE", type: "Plastic", use: "Milk containers and food jars", properties: "Strong and moisture resistant." },
  { name: "LDPE", type: "Plastic", use: "Food bags and liners", properties: "Flexible and lightweight." },
  { name: "PP", type: "Plastic", use: "Food containers and yogurt cups", properties: "Good heat resistance." },
  { name: "Glass", type: "Rigid", use: "Pickles, sauces and jams", properties: "Excellent barrier and chemically stable." },
  { name: "Aluminium Foil", type: "Metal", use: "Chocolate and food pouches", properties: "Excellent light, moisture and oxygen barrier." },
  { name: "Paperboard", type: "Paper", use: "Cereal and bakery boxes", properties: "Lightweight and printable." },
  { name: "Corrugated Cardboard", type: "Paper", use: "Food transportation boxes", properties: "Strong and provides cushioning." },
  { name: "Metallized Film", type: "Flexible", use: "Chips and snacks", properties: "Provides moisture, oxygen and light barrier." },
  { name: "Biodegradable Packaging", type: "Eco-friendly", use: "Selected takeaway packaging", properties: "Designed to biodegrade under specified conditions." }
];

export default function Materials() {
  const [search, setSearch] = useState("");

  const filtered = materials.filter(item =>
    (item.name + item.type + item.use).toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page-content">
      <div className="page-heading">
        <h1>Packaging Materials</h1>
        <p>Explore commonly used food packaging materials.</p>
      </div>

      <input
        className="search-box"
        placeholder="Search materials..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <div className="material-grid">
        {filtered.map(item => (
          <div className="material-card" key={item.name}>
            <h2>{item.name}</h2>
            <span>{item.type}</span>
            <p><b>Properties:</b> {item.properties}</p>
            <p><b>Applications:</b> {item.use}</p>
          </div>
        ))}

        {filtered.length === 0 && <p>No matching materials found.</p>}
      </div>
    </div>
  );
}
