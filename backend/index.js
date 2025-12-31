
const express = require("express");
const multer = require("multer");
const jwt = require("jsonwebtoken");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const upload = multer({ dest: "uploads/" });

app.post("/login", (req, res) => {
  const { username, password } = req.body;
  if (username === "admin" && password === "admin123") {
    const token = jwt.sign({ role: "admin" }, "secret");
    return res.json({ token });
  }
  res.status(401).json({ message: "Unauthorized" });
});

app.post("/upload", upload.single("image"), (req, res) => {
  res.json({ imageUrl: "/uploads/" + req.file.filename });
});

app.listen(5000, () => console.log("Backend running on 5000"));
