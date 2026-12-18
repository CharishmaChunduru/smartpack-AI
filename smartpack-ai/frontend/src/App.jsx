
import React, { useState, useEffect } from "react";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import Recommendation from "./pages/Recommendation";
import Results from "./pages/Results";
import Materials from "./pages/Materials";
import History from "./pages/History";
import About from "./pages/About";

import "./styles/App.css";

const API_URL = "http://localhost:5000/api/packaging";

const initialForm = {
  product: "",
  category: "Snacks",
  quantity: "",
  description: "",
  moisture: "Medium",
  oxygen: "Medium",
  light: "Medium",
  fat: "Medium",
  storage: "Normal Temperature",
  shelfLife: "30 days",
  preference: "No Preference"
};

// Generate packaging recommendation
function getRecommendation(form) {
  let material = "Food-grade PET";
  let alternative = "Food-grade PP";
  let reason = "Offers useful strength and barrier properties for suitable food applications.";
  let properties = "Food compatibility, sealing and barrier performance must be confirmed.";

  if (["Snacks", "Bakery"].includes(form.category)) {
    material = "Metallized Multilayer Film";
    alternative = "High-barrier laminated pouch";
    reason = "Suitable high-barrier structures can help protect snacks from moisture, oxygen and light.";
    properties = "Moisture and oxygen barrier, light protection and seal integrity.";

  } else if (form.category === "Dairy") {
    material = "Food-grade HDPE";
    alternative = "Food-grade PP";
    reason = "HDPE is commonly used for dairy liquid containers.";
    properties = "Moisture resistance, food compatibility and sealing.";

  } else if (["Fruits", "Vegetables"].includes(form.category)) {
    material = "Ventilated Food-grade PET Container";
    alternative = "Ventilated reusable container";
    reason = "Ventilation can support airflow and protect fresh produce.";
    properties = "Ventilation, mechanical protection and moisture management.";

  } else if (form.category === "Beverages") {
    material = "Food-grade PET Bottle";
    alternative = "Glass Bottle";
    reason = "PET bottles are commonly used for beverages.";
    properties = "Liquid containment, sealing and product compatibility.";

  } else if (form.category === "Frozen Foods" || form.storage === "Frozen Storage") {
    material = "Freezer-grade Multilayer Pouch";
    alternative = "Freezer-grade PP Container";
    reason = "Designed to withstand freezing temperatures and maintain packaging integrity.";
    properties = "Low-temperature performance and seal integrity.";

  } else if (form.category === "Meat & Seafood") {
    material = "High-barrier Vacuum Pouch";
    alternative = "Multilayer Barrier Tray";
    reason = "High-barrier packaging can help control oxygen exposure.";
    properties = "Oxygen barrier, leak resistance and food-contact suitability.";

  } else if (form.category === "Grains") {
    material = "Food-grade Moisture-barrier Pouch";
    alternative = "HDPE Packaging with Liner";
    reason = "Moisture protection helps maintain dry grain quality.";
    properties = "Moisture resistance, strength and contamination protection.";
  }

  if (form.preference === "Rigid" && form.storage !== "Frozen Storage") {
    alternative = "Suitable Food-grade Rigid Container";
  } else if (form.preference === "Flexible") {
    alternative = "Suitable Food-grade Flexible Pouch";
  }

  return { material, alternative, reason, properties };
}


// Estimated packaging material cost per unit in INR
function getPackagingCost(material) {
  const costs = {
    "Metallized Multilayer Film": 3,
    "High-barrier laminated pouch": 5,
    "Food-grade HDPE": 4,
    "Food-grade PP": 3,
    "Ventilated Food-grade PET Container": 6,
    "Ventilated reusable container": 8,
    "Food-grade PET Bottle": 4,
    "Glass Bottle": 10,
    "Freezer-grade Multilayer Pouch": 5,
    "Freezer-grade PP Container": 8,
    "High-barrier Vacuum Pouch": 6,
    "Multilayer Barrier Tray": 7,
    "Food-grade Moisture-barrier Pouch": 3,
    "HDPE Packaging with Liner": 4,
    "Suitable Food-grade Rigid Container": 8,
    "Suitable Food-grade Flexible Pouch": 4
  };

  return costs[material] ?? 5;
}


export default function App() {

  const [page, setPage] = useState("dashboard");
  const [form, setForm] = useState(initialForm);
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);


  // Load saved recommendations from MongoDB
  useEffect(() => {

    const fetchHistory = async () => {
      try {

        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("Failed to fetch recommendations");
        }

        const data = await response.json();

        const formattedHistory = data.map(item => ({
          ...item,
          id: item._id,

          product: item.product || item.foodName,
          category: item.category || item.foodCategory,

          material:
            item.material ||
            item.recommendedMaterial ||
            item.packagingMaterial
        }));

        setHistory(formattedHistory);

      } catch (error) {
        console.error("History loading error:", error);
      }
    };

    fetchHistory();

  }, []);


  // Generate packaging recommendation
  const handleSubmit = (e) => {

    e.preventDefault();

    const recommendation = getRecommendation(form);

    const costPerUnit = getPackagingCost(
      recommendation.material
    );

    setResult({
      ...form,
      ...recommendation,
      costPerUnit,
      costCurrency: "INR",
      id: Date.now().toString(),
      date: new Date().toLocaleDateString()
    });

    setPage("results");

  };


  // Save recommendation to MongoDB
  const saveResult = async (item) => {

    if (history.some(x => x.id === item.id)) {
      return;
    }

    try {

      const quantity = Math.max(
        0,
        Number(item.quantity) || 0
      );

      const totalCost = item.costPerUnit * quantity;

      // Prepare data for backend
      const payload = {

        ...item,

        // Required backend fields
        foodName: item.product,
        foodCategory: item.category,

        // Recommended material
        material: item.material,
        recommendedMaterial: item.material,

        // Alternative material
        alternative: item.alternative,

        // Convert shelf life into number
        shelfLife: parseInt(item.shelfLife, 10),

        // Quantity and total estimated cost
        quantity: quantity,
        costPerUnit: item.costPerUnit,
        totalCost: totalCost

      };

      const response = await fetch(API_URL, {

        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify(payload)

      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || data.message || "Unable to save recommendation"
        );
      }

      const savedData = data.data;

      const savedItem = {

        ...savedData,

        id: savedData._id,

        product: savedData.product || savedData.foodName,
        category: savedData.category || savedData.foodCategory,

        material:
          savedData.material ||
          savedData.recommendedMaterial ||
          savedData.packagingMaterial

      };

      // Update history
      setHistory(prev => [savedItem, ...prev]);

      // Update current result
      setResult(savedItem);

      alert("Recommendation saved successfully!");

      console.log("Saved to MongoDB:", savedItem);

    } catch (error) {

      console.error("Save error:", error);

      alert("Unable to save recommendation: " + error.message);

    }

  };


  // Delete recommendation from MongoDB
  const deleteResult = async (id) => {

    if (!window.confirm("Delete this recommendation?")) {
      return;
    }

    try {

      const response = await fetch(
        `${API_URL}/${id}`,
        {
          method: "DELETE"
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Delete failed");
      }

      setHistory(prev =>
        prev.filter(item => item.id !== id)
      );

      alert("Recommendation deleted successfully!");

    } catch (error) {

      console.error("Delete error:", error);

      alert("Unable to delete recommendation: " + error.message);

    }

  };


  return (

    <div className="app-shell">

      <Sidebar page={page} setPage={setPage}/>

      <main className="main-area">

        <Navbar page={page}/>

        {page === "dashboard" && (
          <Dashboard
            setPage={setPage}
            history={history}
          />
        )}

        {page === "recommend" && (
          <Recommendation
            form={form}
            setForm={setForm}
            onSubmit={handleSubmit}
          />
        )}

        {page === "results" && (
          <Results
            result={result}
            setPage={setPage}
            saveResult={saveResult}
            history={history}
          />
        )}

        {page === "materials" && (
          <Materials/>
        )}

        {page === "history" && (
          <History
            history={history}
            deleteResult={deleteResult}
            setResult={setResult}
            setPage={setPage}
          />
        )}

        {page === "about" && (
          <About/>
        )}

        <footer className="app-footer">
          © 2026 SmartPack AI | Intelligent Food Packaging System
        </footer>

      </main>

    </div>

  );

}
