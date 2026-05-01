const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const Task = require("../models/Task");


// 🔹 CREATE TASK
router.post("/create", auth, async (req, res) => {
  try {
    const { title, project, assignedTo, dueDate } = req.body;

    const task = await Task.create({
      title,
      project,
      assignedTo,
      dueDate
    });

    res.json(task);
  } catch (err) {
    res.status(500).json(err);
  }
});


// 🔹 UPDATE TASK STATUS
router.put("/update/:id", auth, async (req, res) => {
  try {
    const { status } = req.body;

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    res.json(task);
  } catch (err) {
    res.status(500).json(err);
  }
});


// 🔹 GET ALL TASKS (for logged-in user)
router.get("/my-tasks", auth, async (req, res) => {
  try {
    const tasks = await Task.find({ assignedTo: req.user.id })
      .populate("project", "name");

    res.json(tasks);
  } catch (err) {
    res.status(500).json(err);
  }
});


// 🔹 GET TASKS BY PROJECT
router.get("/project/:projectId", auth, async (req, res) => {
  try {
    const tasks = await Task.find({ project: req.params.projectId })
      .populate("assignedTo", "name email");

    res.json(tasks);
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;