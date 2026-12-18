
import React from "react";
import { Package, Leaf, ShieldCheck, IndianRupee } from "lucide-react";

export default function Results({ result, setPage, saveResult, history }) {

  if (!result) {
    return <div className="page-content">No result found. Please start a new recommendation.</div>;
  }

  const saved = history.some(item => item.id === result.id);

  // Packaging cost calculation
  const costPerUnit = result.costPerUnit ?? 5;
  const quantity = Math.max(0, Number(result.quantity) || 0);
  const totalCost = costPerUnit * quantity;

  return (
    <div className="page-content">
      <div className="page-heading">
        <h1>Packaging Recommendation</h1>
        <p>Your food packaging analysis is ready.</p>
      </div>

      <div className="result-card">
        <Package size={60} />
        <div>
          <span>RECOMMENDED PACKAGING MATERIAL</span>
          <h2>{result.material}</h2>
          <p>{result.reason}</p>
        </div>
      </div>

      <div className="result-details">
        <h3><ShieldCheck /> Material Suitability</h3>
        <p>{result.properties}</p>

        <hr />

        <h3><Package /> Alternative Material</h3>
        <p>{result.alternative}</p>

        <hr />

        <h3><Leaf /> Sustainability</h3>
        <p>Check local recycling facilities and material disposal requirements.</p>
      </div>

      {/* NEW: Packaging Material Cost */}
      <div className="result-details">
        <h3><IndianRupee /> Packaging Cost Estimation</h3>

        <p>
          <b>Selected Material:</b> {result.material}
        </p>

        <p>
          <b>Cost per packaging unit:</b> ₹{costPerUnit.toFixed(2)}
        </p>

        <p>
          <b>Required quantity:</b> {quantity}
        </p>

        <hr />

        <h2 style={{ color: "#16a34a" }}>
          Total Packaging Cost: ₹{totalCost.toLocaleString("en-IN", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
          })}
        </h2>

        <p style={{ fontSize: "13px", color: "#777" }}>
          Estimated packaging material cost only.
          Actual prices may vary depending on size, thickness,
          supplier and order quantity.
        </p>
      </div>

      <div className="result-details">
        <h3>Product Summary</h3>
        <p><b>Product:</b> {result.product}</p>
        <p><b>Category:</b> {result.category}</p>
        <p><b>Quantity:</b> {result.quantity} kg</p>
        <p><b>Storage:</b> {result.storage}</p>
        <p><b>Shelf Life:</b> {result.shelfLife}</p>
      </div>

      <div className="result-actions">
        <button onClick={() => saveResult(result)} disabled={saved}>
          {saved ? "Saved" : "Save Recommendation"}
        </button>

        <button onClick={() => window.print()}>Print Report</button>

        <button onClick={() => setPage("recommend")}>New Analysis</button>
      </div>

      <p className="disclaimer">
        Note: This is a preliminary rule-based demonstration. Final material
        suitability requires technical testing and food-contact compliance checks.
      </p>
    </div>
  );
}
