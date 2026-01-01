
const express = require("express");
const cors = require("cors");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const app = express();
app.use(cors());
app.use(express.json());

const uploadsDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir);

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "_" + file.originalname);
  }
});
const upload = multer({ storage });

let submissions = [];

app.post("/upload", upload.single("file"), (req, res) => {
  const { name, phone, address, description } = req.body;

  const entry = {
    id: Date.now(),
    name,
    phone,
    address,
    description,
    file: req.file ? req.file.filename : null,
    status: "Pending"
  };

  submissions.push(entry);
  res.json({ message: "Uploaded successfully!", entry });
});

app.get("/admin", (req, res) => {
  res.json(submissions);
});

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.listen(3000, () => console.log("Server running on port 3000"));
