const express = require("express");
const fs = require("fs");

const router = express.Router();

const jobsFile = "./data/jobs.json";

router.get("/", (req, res) => {

  const jobs = JSON.parse(fs.readFileSync(jobsFile));
  res.json(jobs);

});

router.post("/", (req, res) => {

  const jobs = JSON.parse(fs.readFileSync(jobsFile));

  const newJob = {
    id: Date.now(),
    ...req.body
  };

  jobs.push(newJob);

  fs.writeFileSync(jobsFile, JSON.stringify(jobs, null, 2));

  res.json(newJob);

});

module.exports = router;