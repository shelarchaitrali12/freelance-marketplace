// frontend/src/App.jsx
import React, { useEffect, useState } from "react";

function App() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    // Fetch projects from backend
    fetch("http://localhost:5000/api/projects")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch projects");
        }
        return res.json();
      })
      .then((data) => {
        setProjects(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <div style={{ padding: "20px" }}>Loading projects...</div>;
  if (error) return <div style={{ padding: "20px", color: "red" }}>{error}</div>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Freelance Projects</h1>
      {projects.length === 0 ? (
        <p>No projects found.</p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
          {projects.map((project) => (
            <div
              key={project._id}
              style={{
                border: "1px solid #ccc",
                padding: "15px",
                borderRadius: "8px",
              }}
            >
              <h2>{project.title}</h2>
              <p>{project.description}</p>
              <p>
                <strong>Budget:</strong> ${project.budget}
              </p>
              <p>
                <small>Owner ID: {project.owner}</small>
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;