const express = require("express");
const fs = require("fs");

const router = express.Router();

const applicationsFile = "./data/applications.json";

router.post("/", (req, res) => {

  const apps = JSON.parse(fs.readFileSync(applicationsFile));

  apps.push(req.body);

  fs.writeFileSync(applicationsFile, JSON.stringify(apps, null, 2));

  res.json({ message: "Application submitted" });

});

module.exports = router;