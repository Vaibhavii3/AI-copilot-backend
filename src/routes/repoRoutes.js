const express = require("express");
const {
  ingestRepository,
  getRepositoryStatus
} = require("../controllers/repoController");

const router = express.Router();

router.post("/ingest", ingestRepository);
router.get("/:id/status", getRepositoryStatus);

module.exports = router;

