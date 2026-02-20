const Project = require('../models/Project');  // Make sure path is correct

const getProjects = async (req, res) => {
  try {
    const projects = await Project.find();   // fetch all projects
    res.json(projects);                       // send to frontend
  } catch (error) {
    console.error(error.message);            // show exact error in terminal
    res.status(500).json({ message: "failed to load projects" });
  }
};

module.exports = { getProjects };