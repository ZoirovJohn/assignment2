const File = require("../models/File");
const path = require("path");

exports.uploadFile = async (req, res) => {
  try {
    const { title, description } = req.body;
    const file = new File({
      title,
      description,
      filename: req.file.filename,
      originalname: req.file.originalname,
    });
    await file.save();
    res.status(201).json(file);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getFiles = async (req, res) => {
  const files = await File.find().sort({ createdAt: -1 });
  res.json(files);
};

exports.getSharedFile = async (req, res) => {
  try {
    const file = await File.findById(req.params.id);
    if (!file) return res.status(404).json({ error: "File not found" });
    const filePath = path.join(__dirname, "..", "uploads", file.filename);
    res.download(filePath, file.originalname);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
