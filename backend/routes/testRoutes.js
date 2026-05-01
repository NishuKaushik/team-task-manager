const express = require("express");
const router = express.Router();

// FIXED imports (check spelling carefully)
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

// debug check (temporary)
console.log("auth type:", typeof auth);
console.log("role type:", typeof role);

router.get("/user", auth, (req, res) => {
  res.json({ msg: "User access granted", user: req.user });
});

router.get("/admin", auth, role(["admin"]), (req, res) => {
  res.json({ msg: "Admin access granted" });
});

module.exports = router;