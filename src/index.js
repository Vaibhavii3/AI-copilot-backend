const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const { connectToMongo } = require("./config/db");
const repoRoutes = require("./routes/repoRoutes");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    service: "ai-developer-copilot-backend"
  });
});

app.use("/api/repos", repoRoutes);

connectToMongo().then(() => {
  app.listen(PORT, () => {
    console.log(`Backend server listening on port ${PORT}`);
  });
});

