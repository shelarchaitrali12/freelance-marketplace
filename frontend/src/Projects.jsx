// Projects.jsx
import { useEffect, useState } from "react";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [budget, setBudget] = useState("");
  const [error, setError] = useState(null);

  // Fetch all projects from backend
  const fetchProjects = () => {
    fetch("http://localhost:5000/api/projects")
      .then((res) => res.json())
      .then((data) => {
        setProjects(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  // Handle adding new project
  const handleCreate = () => {
    if (!title || !description || !budget) {
      alert("Please fill all fields");
      return;
    }

    fetch("http://localhost:5000/api/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, description, budget })
    })
      .then((res) => res.json())
      .then(() => {
        setTitle("");
        setDescription("");
        setBudget("");
        fetchProjects(); // Refresh project list
      })
      .catch(() => alert("Error creating project"));
  };

  if (loading) return <p>Loading projects...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div style={{ maxWidth: "600px", margin: "20px auto" }}>
      <h2 style={{ textAlign: "center" }}>Projects / Gigs</h2>

      {/* Add new project form */}
      <div
        style={{
          marginBottom: "20px",
          border: "1px solid #ddd",
          padding: "16px",
          borderRadius: "8px"
        }}
      >
        <h3>Add New Project</h3>
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ width: "100%", marginBottom: "8px", padding: "8px" }}
        />
        <input
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{ width: "100%", marginBottom: "8px", padding: "8px" }}
        />
        <input
          placeholder="Budget"
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
          style={{ width: "100%", marginBottom: "8px", padding: "8px" }}
        />
        <button onClick={handleCreate} style={{ padding: "8px 16px" }}>
          Create
        </button>
      </div>

      {/* Projects list */}
      {projects.map((p) => (
        <div
          key={p.id}
          style={{
            border: "1px solid #ddd",
            borderRadius: "8px",
            padding: "16px",
            marginBottom: "12px",
            boxShadow: "1px 1px 5px rgba(0,0,0,0.1)"
          }}
        >
          <h3>{p.title}</h3>
          <p>{p.description}</p>
          <p>
            <strong>Budget:</strong> {p.budget}
          </p>
        </div>
      ))}
    </div>
  );
}