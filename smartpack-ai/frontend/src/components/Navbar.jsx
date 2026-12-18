
import React from "react";
import { Bell, User } from "lucide-react";

export default function Navbar({ page }) {
  const titles = {
    dashboard: "Dashboard",
    recommend: "New Recommendation",
    results: "Packaging Results",
    materials: "Packaging Materials",
    history: "Recommendation History",
    about: "About SmartPack AI"
  };

  return (
    <header className="navbar">
      <div>
        <h3>{titles[page]}</h3>
        <p>SmartPack AI / {titles[page]}</p>
      </div>

      <div className="navbar-right">
        <span className="status">● System Demo</span>
        <div className="user">
          <User size={17} /> Admin
        </div>
      </div>
    </header>
  );
}
