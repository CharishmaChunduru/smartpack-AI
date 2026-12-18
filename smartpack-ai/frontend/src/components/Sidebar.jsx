
import React from "react";
import {
  LayoutDashboard, ClipboardList, Layers, Clock, Info,
  Package, Leaf
} from "lucide-react";

export default function Sidebar({ page, setPage }) {
  const menus = [
    { id: "dashboard", name: "Dashboard", icon: LayoutDashboard },
    { id: "recommend", name: "New Recommendation", icon: ClipboardList },
    { id: "materials", name: "Packaging Materials", icon: Layers },
    { id: "history", name: "History", icon: Clock },
    { id: "about", name: "About Us", icon: Info }
  ];

  return (
    <aside className="sidebar">
      <div className="brand">
        <Package size={30} />
        <h2>SmartPack <span>AI</span></h2>
      </div>

      <p className="menu-title">MAIN MENU</p>

      {menus.map(item => {
        const Icon = item.icon;
        return (
          <button
            key={item.id}
            className={`nav-item ${page === item.id || (page === "results" && item.id === "recommend") ? "active" : ""}`}
            onClick={() => setPage(item.id)}
          >
            <Icon size={19} />
            {item.name}
          </button>
        );
      })}

      <div className="sidebar-bottom">
        <Leaf size={25} />
        <h4>Pack Smart. Live Green.</h4>
        <p>Better packaging for a better future.</p>
      </div>
    </aside>
  );
}
