
const express = require("express");
const fs = require("fs");
const path = require("path");
const router = express.Router();

const file = path.join(__dirname, "../data/projects.json");

router.get("/", (req, res) => {
  res.json(JSON.parse(fs.readFileSync(file, "utf8")));
});

router.post("/", (req, res) => {
  const projects = JSON.parse(fs.readFileSync(file, "utf8"));
  const project = { id: Date.now(), ...req.body };

  projects.push(project);
  fs.writeFileSync(file, JSON.stringify(projects, null, 2));
  res.json(project);
});

module.exports = router;