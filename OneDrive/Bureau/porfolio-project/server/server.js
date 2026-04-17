require("dotenv").config(); // ← MUST be first

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API is running...");
});

// connect MongoDB
mongoose.connect(process.env.MONGO_URI, {
  family: 4,
})
.then(() => console.log("MongoDB connected"))
.catch((err) => console.log(err));


// routes
app.use("/api/projects", require("./routes/projectRoutes"));

app.listen(5000, () => {
  console.log("Server running on port 5000");
});

