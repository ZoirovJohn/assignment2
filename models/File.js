const mongoose = require("mongoose");

const fileSchema = new mongoose.Schema({
  title: String,
  description: String,
  filename: String,
  originalname: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("File", fileSchema);
