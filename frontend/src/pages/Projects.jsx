import { useEffect, useState } from "react";
import { API } from "../api/auth";

function Projects() {
  const [projects, setProjects] = useState([]);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [budget, setBudget] = useState("");

  // LOAD PROJECTS
  useEffect(() => {
    API.get("/projects")
      .then((res) => setProjects(res.data))
      .catch(() => alert("Failed to load projects"));
  }, []);

  // CREATE PROJECT
  const createProject = async () => {
    try {
      await API.post("/projects", {
        title,
        description,
        budget,
      });

      alert("Project created");

      // reload list
      const res = await API.get("/projects");
      setProjects(res.data);

      // clear inputs
      setTitle("");
      setDescription("");
      setBudget("");

    } catch (err) {
      alert("Failed to create project");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Available Projects</h1>

      <h2>Create Project</h2>

      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <br /><br />

      <input
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <br /><br />

      <input
        placeholder="Budget"
        value={budget}
        onChange={(e) => setBudget(e.target.value)}
      />
      <br /><br />

      <button onClick={createProject}>Post Project</button>

      <hr />

      {projects.length === 0 ? (
        <p>No projects yet</p>
      ) : (
        projects.map((p) => (
          <div key={p._id}>
            <h3>{p.title}</h3>
            <p>{p.description}</p>
            <p>Budget: {p.budget}</p>
            <hr />
          </div>
        ))
      )}
    </div>
  );
}

export default Projects;