import React, { useEffect, useState } from "react";
import { api } from "../api";

export default function ReferencesPage() {
  const [references, setReferences] = useState([]);
  const [error, setError] = useState("");
  useEffect(() => { api.list("references").then((data) => setReferences(Array.isArray(data) ? data : [])).catch((requestError) => setError(requestError.message)); }, []);
  return (
    <section className="section"><div className="container">
      <p className="eyebrow">KIND WORDS</p><h1>References</h1>
      {error && <p className="api-error" role="alert">{error}</p>}
      {!error && references.length === 0 ? <p>References will appear here once they are added from the admin dashboard.</p> : <div className="card-grid">
        {references.map((reference) => <article className="reference-card" key={reference._id || reference.id}><h2>{reference.firstName || reference.firstname} {reference.lastName || reference.lastname}</h2>{reference.position && <p>{reference.position}{reference.company ? ` · ${reference.company}` : ""}</p>}{reference.email && <a href={`mailto:${reference.email}`}>{reference.email}</a>}</article>)}
      </div>}
    </div></section>
  );
}
