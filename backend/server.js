const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let jobs = [];

app.get("/jobs", (req, res) => {
  res.json(jobs);
});

app.post("/jobs", (req, res) => {
  const job = { id: Date.now(), ...req.body };
  jobs.push(job);
  res.json(job);
});

app.post("/apply", (req, res) => {
  console.log("Application received:", req.body);
  res.json({ message: "Application submitted" });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
