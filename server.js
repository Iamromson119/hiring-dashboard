const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://localhost:27017/hiring_dashboard")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

const candidateSchema = new mongoose.Schema({
  name: String,
  email: String,
  role: String,
  stage: { type: String, default: "Applied" }
}, { timestamps: true });

const Candidate = mongoose.model("Candidate", candidateSchema);

const STAGES = ["Applied", "Interview", "Offer", "Hired", "Rejected"];

app.get("/candidates", async (req, res) => {
  try {
    const data = await Candidate.find().sort({ createdAt: -1 });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Could not fetch candidates" });
  }
});

app.post("/candidates", async (req, res) => {
  try {
    const { name, email, role } = req.body;
    if (!name || !email || !role) {
      return res.status(400).json({ error: "Name, email and role are required" });
    }
    const candidate = new Candidate({ name, email, role, stage: "Applied" });
    await candidate.save();
    res.status(201).json(candidate);
  } catch (err) {
    res.status(500).json({ error: "Could not add candidate" });
  }
});

app.put("/candidates/:id", async (req, res) => {
  try {
    const { stage } = req.body;
    if (!STAGES.includes(stage)) {
      return res.status(400).json({ error: "Invalid stage" });
    }
    const updated = await Candidate.findByIdAndUpdate(req.params.id, { stage }, { new: true });
    if (!updated) return res.status(404).json({ error: "Candidate not found" });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: "Could not update candidate" });
  }
});

app.delete("/candidates/:id", async (req, res) => {
  try {
    const deleted = await Candidate.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Candidate not found" });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Could not delete candidate" });
  }
});

app.listen(5000, () => console.log("Server running on 5000"));
