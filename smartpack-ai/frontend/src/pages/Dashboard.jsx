
import React from "react";
import { Package, Leaf, Layers, Clock, ArrowRight } from "lucide-react";
import StatCard from "../components/StatCard";
import "../styles/Dashboard.css";

export default function Dashboard({ setPage, history }) {
  return (
    <div className="page-content">

      <section className="hero">
        <div>
          <span>SMART FOOD PACKAGING</span>
          <h1>Choose the Right Packaging for Your Food Products</h1>
          <p>
            Discover suitable packaging materials based on food properties,
            storage conditions and shelf-life requirements.
          </p>
          <button onClick={() => setPage("recommend")}>
            Start Recommendation <ArrowRight size={17} />
          </button>
        </div>
        <Package size={100} />
      </section>

      <h2 className="section-title">Dashboard Overview</h2>

      <div className="stats-grid">
        <StatCard icon={<Package />} title="Total Recommendations" value={history.length} />
        <StatCard icon={<Layers />} title="Packaging Materials" value="10+" />
        <StatCard icon={<Leaf />} title="Eco Alternatives" value="03+" />
        <StatCard icon={<Clock />} title="Food Categories" value="10" />
      </div>

      <h2 className="section-title">Our Features</h2>

      <div className="feature-grid">
        <div className="feature-card">
          <Package />
          <h3>Material Selection</h3>
          <p>Find suitable packaging materials for different food products.</p>
        </div>

        <div className="feature-card">
          <Clock />
          <h3>Shelf-Life Support</h3>
          <p>Consider storage conditions and shelf-life requirements.</p>
        </div>

        <div className="feature-card">
          <Layers />
          <h3>Material Database</h3>
          <p>Explore packaging materials and their properties.</p>
        </div>

        <div className="feature-card">
          <Leaf />
          <h3>Sustainability</h3>
          <p>Discover recyclable and alternative packaging options.</p>
        </div>
      </div>

      <div className="recent-panel">
        <h3>Recent Recommendations</h3>
        {history.length === 0 ? (
          <p>No recommendations yet. Start your first analysis!</p>
        ) : (
          history.slice(0, 5).map(item => (
            <div className="recent-row" key={item.id}>
              <b>{item.product}</b>
              <span>{item.material}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
