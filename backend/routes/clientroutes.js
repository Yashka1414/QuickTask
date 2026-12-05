
const express = require("express");
const fs = require("fs");
const path = require("path");

const router = express.Router();
const file = path.join(__dirname, "../data/clients.json");

router.get("/", (req, res) => {
  res.json(JSON.parse(fs.readFileSync(file, "utf8")));
});

router.post("/", (req, res) => {
  const clients = JSON.parse(fs.readFileSync(file, "utf8"));
  const client = { id: Date.now(), ...req.body };

  clients.push(client);
  fs.writeFileSync(file, JSON.stringify(clients, null, 2));
  res.status(201).json(client);
});

router.put("/:id", (req, res) => {
  const clients = JSON.parse(fs.readFileSync(file, "utf8"));
  const index = clients.findIndex(c => String(c.id) === req.params.id);

  if (index === -1) return res.status(404).json({ message: "Client not found" });

  clients[index] = { ...clients[index], ...req.body };
  fs.writeFileSync(file, JSON.stringify(clients, null, 2));
  res.json(clients[index]);
});

router.delete("/:id", (req, res) => {
  const clients = JSON.parse(fs.readFileSync(file, "utf8"));
  const updated = clients.filter(c => String(c.id) !== req.params.id);

  if (updated.length === clients.length) {
    return res.status(404).json({ message: "Client not found" });
  }

  fs.writeFileSync(file, JSON.stringify(updated, null, 2));
  res.json({ message: "Client deleted" });
});

module.exports = router;
