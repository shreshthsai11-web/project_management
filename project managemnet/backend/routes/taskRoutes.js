const express = require("express");
const Task = require("../models/Task");

const router = express.Router();

// Create Task
router.post("/", async (req, res) => {

    const task = new Task(req.body);

    await task.save();

    res.json(task);

});

// Get Tasks
router.get("/", async (req, res) => {

    const tasks = await Task.find();

    res.json(tasks);

});

// Update Task Status
router.put("/:id", async (req, res) => {

    const task = await Task.findById(req.params.id);

    task.status = req.body.status;

    await task.save();

    res.json(task);

});

// Add Comment
router.post("/:id/comment", async (req, res) => {

    const task = await Task.findById(req.params.id);

    task.comments.push(req.body.comment);

    await task.save();

    res.json(task);

});

module.exports = router;