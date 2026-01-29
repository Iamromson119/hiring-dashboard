const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/hiring_dashboard")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

const Candidate = mongoose.model("Candidate", {
  name: String,
  email: String,
  role: String,
  stage: String
});

// Get all candidates
app.get("/candidates", async (req, res) => {
  const data = await Candidate.find();
  res.json(data);
});

// Add candidate
app.post("/candidates", async (req, res) => {
  const candidate = new Candidate(req.body);
  await candidate.save();
  res.json(candidate);
});

// Update stage
app.put("/candidates/:id", async (req, res) => {
  await Candidate.findByIdAndUpdate(req.params.id, { stage: req.body.stage });
  res.send("Updated");
});

// Delete candidate
app.delete("/candidates/:id", async (req, res) => {
  await Candidate.findByIdAndDelete(req.params.id);
  res.send("Deleted");
});

app.listen(5000, () => console.log("Server running on 5000"));
