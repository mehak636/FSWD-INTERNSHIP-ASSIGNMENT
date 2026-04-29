const express = require("express");
const router = express.Router();
const fs = require("fs");
const path = require("path");

const dataPath = path.join(__dirname, "../data/folders.json");

// Helper function to read data
const readData = () => {
  const data = fs.readFileSync(dataPath);
  return JSON.parse(data);
};

// Helper function to write data
const writeData = (data) => {
  fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
};


// 📌 GET all folders
router.get("/", (req, res) => {
  const data = readData();
  res.json(data);
});


// 📌 GET folder by ID
router.get("/:id", (req, res) => {
  const data = readData();
  const folder = data.find(f => f.id == req.params.id);

  if (!folder) {
    return res.status(404).json({ message: "Folder not found" });
  }

  res.json(folder);
});


// 📌 POST create new folder
router.post("/", (req, res) => {
  const data = readData();
  
  const newFolder = {
    id: Date.now(),
    name: req.body.name,
    files: []
  };

  data.push(newFolder);
  writeData(data);

  res.json(newFolder);
});


// 📌 PUT update folder
router.put("/:id", (req, res) => {
  let data = readData();

  data = data.map(folder => {
    if (folder.id == req.params.id) {
      return { ...folder, name: req.body.name };
    }
    return folder;
  });

  writeData(data);
  res.json({ message: "Folder updated" });
});


// 📌 DELETE folder
router.delete("/:id", (req, res) => {
  let data = readData();

  data = data.filter(folder => folder.id != req.params.id);

  writeData(data);
  res.json({ message: "Folder deleted" });
});

module.exports = router;