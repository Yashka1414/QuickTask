
const express = require("express");
const fs = require("fs");
const path = require("path");

const router = express.Router();
const file = path.join(__dirname, "../data/tasks.json");

// Get all tasks
router.get("/", (req, res) => {
  const tasks = JSON.parse(fs.readFileSync(file, "utf8"));
  res.json(tasks);
});

// Add task
router.post("/", (req, res) => {
  const tasks = JSON.parse(fs.readFileSync(file, "utf8"));

  if (!req.body.title || !req.body.title.trim()) {
    return res.status(400).json({ message: "Task title is required" });
  }

  const task = {
    id: Date.now(),
    title: req.body.title.trim(),
    status: "Pending"
  };

  tasks.push(task);
  fs.writeFileSync(file, JSON.stringify(tasks, null, 2));

  res.status(201).json(task);
});

// Update task
router.put("/:id", (req, res) => {
  const tasks = JSON.parse(fs.readFileSync(file, "utf8"));
  const index = tasks.findIndex(t => String(t.id) === req.params.id);

  if (index === -1) {
    return res.status(404).json({ message: "Task not found" });
  }

  tasks[index] = {
    ...tasks[index],
    title: req.body.title ?? tasks[index].title,
    status: req.body.status ?? tasks[index].status
  };

  fs.writeFileSync(file, JSON.stringify(tasks, null, 2));
  res.json(tasks[index]);
});

// Delete task
router.delete("/:id", (req, res) => {
  const tasks = JSON.parse(fs.readFileSync(file, "utf8"));
  const updatedTasks = tasks.filter(t => String(t.id) !== req.params.id);

  if (updatedTasks.length === tasks.length) {
    return res.status(404).json({ message: "Task not found" });
  }

  fs.writeFileSync(file, JSON.stringify(updatedTasks, null, 2));
  res.json({ message: "Task deleted" });
});

module.exports = router;
