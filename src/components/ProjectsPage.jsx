import React, { useEffect, useState } from "react";
import { api } from "../api";

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [error, setError] = useState("");
  useEffect(() => { api.list("projects").then((data) => setProjects(Array.isArray(data) ? data : [])).catch((requestError) => setError(requestError.message)); }, []);
  return (
    <section className="section"><div className="container">
      <p className="eyebrow">MY WORK</p><h1>Featured Projects</h1>
      {error && <p className="api-error" role="alert">{error}</p>}
      {!error && projects.length === 0 ? <p>Projects will appear here once they are added from the admin dashboard.</p> : <div className="card-grid">
        {projects.map((project) => <article className="project-card" key={project._id || project.id}>
          {project.image && <img src={project.image} alt={`${project.title} project preview`} loading="lazy" />}
          <div className="card-content"><h2>{project.title}</h2><p>{project.description}</p>{project.completion && <p><strong>Completed:</strong> {new Date(project.completion).toLocaleDateString()}</p>}</div>
        </article>)}
      </div>}
    </div></section>
  );
}
