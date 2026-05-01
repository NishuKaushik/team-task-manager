const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

const Project = require("../models/Project");

// create project (admin only)
router.post("/create", auth, role(["admin"]), async (req, res) => {
  try {
    const { name, members } = req.body;

    const project = await Project.create({
      name,
      members,
      createdBy: req.user.id
    });

    res.json(project);
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;