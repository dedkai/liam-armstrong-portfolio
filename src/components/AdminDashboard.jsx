import React from "react";
import { Link } from "react-router-dom";
import { resourceDefinitions } from "../api";

export default function AdminDashboard() {
  return (
    <section className="section admin-section">
      <div className="container">
        <p className="eyebrow">PORTFOLIO MANAGEMENT</p>
        <h1>Admin Dashboard</h1>
        <p className="admin-intro">Manage the portfolio records stored by your backend API. Choose a collection to add, edit, or remove entries.</p>
        <div className="admin-resource-grid">
          {Object.entries(resourceDefinitions).map(([key, resource]) => (
            <Link className="admin-resource-card" to={`/admin/${key}`} key={key}>
              <span className="admin-card-label">Manage collection</span>
              <h2>{resource.label}</h2>
              <span className="admin-card-action">Open {resource.label.toLowerCase()} →</span>
            </Link>
          ))}
        </div>
        <p className="admin-notice">Authentication is not enabled yet. Protect this dashboard and its API routes before using it with private or production data.</p>
      </div>
    </section>
  );
}
