
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/tasks", require("./routes/taskRoutes"));
app.use("/api/clients", require("./routes/clientroutes"));
app.use("/api/projects", require("./routes/projectRoutes"));
app.use("/api/employees", require("./routes/employeeRoutes"));

app.get("/", (req, res) => {
  res.json({ message: "ClientOps API Running" });
});

app.listen(5000, "0.0.0.0", () => {
  console.log("ClientOps running on port 5000");
});