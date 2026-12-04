import React, { useEffect, useState } from "react";
import { api } from "../api";

export default function ServicesPage() {
  const [services, setServices] = useState([]);
  const [error, setError] = useState("");
  useEffect(() => { api.list("services").then((data) => setServices(Array.isArray(data) ? data : [])).catch((requestError) => setError(requestError.message)); }, []);
  return (
    <section className="section"><div className="container">
      <p className="eyebrow">WHAT I DO</p><h1>Services</h1>
      {error && <p className="api-error" role="alert">{error}</p>}
      {!error && services.length === 0 ? <p>Services will appear here once they are added from the admin dashboard.</p> : <div className="card-grid">
        {services.map((service) => <article className="service-card" key={service._id || service.id}><span className="service-icon" aria-hidden="true">✦</span><h2>{service.title}</h2><p>{service.description}</p></article>)}
      </div>}
    </div></section>
  );
}
