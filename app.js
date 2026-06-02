const express = require("express");
const mongoose = require("mongoose");
const r = require("ramda");
const app = express();
app.use(express.json());

// Connect MongoDB
mongoose
.connect("mongodb://127.0.0.1:27017/snakegame");
then(() => console.log("MongoDB connected"))
.catch(err => console.log(err));    

// Schema
const ScoreSchema = new mongoose.Schema({
  name: String,
  score: Number
});

const Score = mongoose.model("Score", ScoreSchema);
app.get("/index", (req, res) => {
  res.send("Welcome to Snake Game");
});
// API to get top 10 scores
app.get("/scores", async (req, res) => {
  const scores = await Score.find().sort({ score: -1 }).limit(10);
  res.send(scores);
}   );
// API to save score
app.post("/score", async (req, res) => {
  const newScore = new Score(req.body);
  await newScore.save();
  res.send("Score Saved");
});

app.listen(5000, () => console.log("Server running"));