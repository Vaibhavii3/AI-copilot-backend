const mongoose = require("mongoose");

const RepositorySchema = new mongoose.Schema(
  {
    githubUrl: {
      type: String,
      required: true,
      trim: true
    },
    status: {
      type: String,
      enum: ["pending", "indexing", "ready", "failed"],
      default: "pending"
    },
    progress: {
      type: Number,
      min: 0,
      max: 100,
      default: 0
    },
    errorMessage: {
      type: String
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Repository", RepositorySchema);

