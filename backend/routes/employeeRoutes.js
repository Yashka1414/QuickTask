
const express = require("express");
const fs = require("fs");
const path = require("path");

const router = express.Router();
const file = path.join(__dirname, "../data/employees.json");

router.get("/", (req, res) => {
  res.json(JSON.parse(fs.readFileSync(file, "utf8")));
});

router.post("/", (req, res) => {
  const employees = JSON.parse(fs.readFileSync(file, "utf8"));
  const employee = { id: Date.now(), ...req.body };

  employees.push(employee);
  fs.writeFileSync(file, JSON.stringify(employees, null, 2));
  res.status(201).json(employee);
});

router.put("/:id", (req, res) => {
  const employees = JSON.parse(fs.readFileSync(file, "utf8"));
  const index = employees.findIndex(e => String(e.id) === req.params.id);

  if (index === -1) return res.status(404).json({ message: "Not found" });

  employees[index] = { ...employees[index], ...req.body };
  fs.writeFileSync(file, JSON.stringify(employees, null, 2));
  res.json(employees[index]);
});

router.delete("/:id", (req, res) => {
  const employees = JSON.parse(fs.readFileSync(file, "utf8"));
  const updated = employees.filter(e => String(e.id) !== req.params.id);

  if (updated.length === employees.length) {
    return res.status(404).json({ message: "Not found" });
  }

  fs.writeFileSync(file, JSON.stringify(updated, null, 2));
  res.json({ message: "Employee deleted" });
});

module.exports = router;
