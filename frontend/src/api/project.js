import axios from "axios";

const API_URL = "http://localhost:5000/api/projects";

// get all projects
export const getProjects = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

// apply to a project
export const applyProject = async (projectId) => {
  const response = await axios.post(`${API_URL}/apply/${projectId}`);
  return response.data;
};