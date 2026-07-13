const express = require("express");
const Project = require("../models/Project");

const router = express.Router();

// Create Project
router.post("/", async (req, res) => {

    const project = new Project(req.body);

    await project.save();

    res.json(project);

});

// Get All Projects
router.get("/", async (req, res) => {

    const projects = await Project.find();

    res.json(projects);

});

// Get Single Project
router.get("/:id", async (req, res) => {

    const project = await Project.findById(req.params.id);

    res.json(project);

});

// Delete Project
router.delete("/:id", async (req, res) => {

    await Project.findByIdAndDelete(req.params.id);

    res.json({
        message: "Project Deleted"
    });

});

module.exports = router;