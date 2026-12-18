
import React from "react";
import { Package, Leaf, Target, Lightbulb } from "lucide-react";

export default function About() {
  return (
    <div className="page-content">
      <div className="about-hero">
        <Package size={55}/>
        <h1>SmartPack AI</h1>
        <p>Intelligent Food Packaging Material Recommendation System</p>
      </div>

      <div className="about-grid">

        <div className="about-card">
          <Target size={30}/>
          <h3>Our Objective</h3>
          <p>
            To help food manufacturers identify suitable packaging materials
            according to food properties and storage requirements.
          </p>
        </div>

        <div className="about-card">
          <Lightbulb size={30}/>
          <h3>Problem We Solve</h3>
          <p>
            Choosing unsuitable packaging can affect food quality, protection,
            storage and waste.
          </p>
        </div>

        <div className="about-card">
          <Package size={30}/>
          <h3>Our Solution</h3>
          <p>
            Collect food product details and recommend suitable packaging
            materials with explanations.
          </p>
        </div>

        <div className="about-card">
          <Leaf size={30}/>
          <h3>Future Scope</h3>
          <p>
            AI-based recommendations, supplier price comparison,
            material lifecycle analysis and sustainability assessment.
          </p>
        </div>

      </div>
    </div>
  );
}
