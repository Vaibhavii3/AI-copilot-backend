const Repository = require("../models/Repository");

async function ingestRepository(req, res) {
  try {
    const { githubUrl } = req.body || {};

    if (!githubUrl || typeof githubUrl !== "string") {
      return res
        .status(400)
        .json({ error: "githubUrl is required and must be a string" });
    }

    const repo = await Repository.create({
      githubUrl: githubUrl.trim(),
      status: "pending",
      progress: 0
    });

    return res.status(201).json({
      id: repo._id,
      githubUrl: repo.githubUrl,
      status: repo.status,
      progress: repo.progress,
      createdAt: repo.createdAt
    });
  } catch (err) {
    console.error("Error in ingestRepository:", err);
    return res
      .status(500)
      .json({ error: "Failed to create repository ingestion job" });
  }
}

async function getRepositoryStatus(req, res) {
  try {
    const { id } = req.params;
    const repo = await Repository.findById(id).lean();

    if (!repo) {
      return res.status(404).json({ error: "Repository not found" });
    }

    return res.json({
      id: repo._id,
      githubUrl: repo.githubUrl,
      status: repo.status,
      progress: repo.progress,
      errorMessage: repo.errorMessage,
      createdAt: repo.createdAt,
      updatedAt: repo.updatedAt
    });
  } catch (err) {
    console.error("Error in getRepositoryStatus:", err);
    return res.status(500).json({ error: "Failed to fetch repository status" });
  }
}

module.exports = {
  ingestRepository,
  getRepositoryStatus
};

