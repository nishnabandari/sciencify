const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/scienceDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Create Schema
const SuggestionSchema = new mongoose.Schema({
    name: String,
    email: String,
    title: String,
    category: String,
    description: String,
});

const Suggestion = mongoose.model("Suggestion", SuggestionSchema);

// Route to save suggestion
app.post("/submit", async (req, res) => {
    console.log("Received:", req.body);

    try {
        const suggestion = new Suggestion(req.body);
        await suggestion.save();
        res.json({ message: "Saved successfully" });
    } catch (err) {
        console.log(err);
        res.status(500).json({ message: "Error saving data" });
    }
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});
