const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const Task = require("../models/Task");

// dashboard summary
router.get("/", auth, async (req, res) => {
  try {
    const userId = req.user.id;

    const total = await Task.countDocuments({ assignedTo: userId });
    const completed = await Task.countDocuments({
      assignedTo: userId,
      status: "done"
    });
    const pending = await Task.countDocuments({
      assignedTo: userId,
      status: { $ne: "done" }
    });

    const overdue = await Task.countDocuments({
      assignedTo: userId,
      dueDate: { $lt: new Date() },
      status: { $ne: "done" }
    });

    res.json({
      total,
      completed,
      pending,
      overdue
    });

  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;