const express = require("express");
const multer = require("multer");
const path = require("path");
const cors = require("cors");
const { exec } = require("child_process");
const fs = require("fs");

const app = express();
const uploadDir = path.join(__dirname, "uploads");

// Ensure uploads folder exists
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Multer storage config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}_${file.originalname}`);
  },
});

const upload = multer({ storage });

app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());

app.post("/upload", upload.single("video"), (req, res) => {

  if (!req.file) {
    return res.status(400).json({ error: "No file uploaded" });
  }

  const videoPath = path.resolve(req.file.path);

  console.log("Processing video:", videoPath);

  // ✅ Wait 1 second to ensure file is fully written
  setTimeout(() => {

    // ✅ Use Python 3.11 explicitly
    exec(`py -3.11 test_video.py "${videoPath}"`, { cwd: __dirname }, (error, stdout, stderr) => {

     if (error) {
  console.error("Execution Error:", error);
  console.error("stderr:", stderr);
  console.error("stdout:", stdout);

  return res.status(500).json({
    error: error.message,
    stderr: stderr,
    stdout: stdout
  });
}

      if (stderr) {
        console.error("Python stderr:", stderr);
      }

      console.log("Raw Python Output:", stdout);

      try {

        // Extract JSON safely
        const lines = stdout.trim().split("\n");

        const jsonLine = lines.find(line =>
          line.trim().startsWith("{") && line.trim().endsWith("}")
        );

        if (!jsonLine) {
          throw new Error("No valid JSON found");
        }

        const result = JSON.parse(jsonLine.trim());

        console.log("Parsed Result:", result);

        res.json(result);

      } catch (parseError) {

        console.error("JSON Parse Error:", parseError);

        res.status(500).json({
          error: "Invalid output from Python script",
          raw_output: stdout
        });

      }

    });

  }, 1000); // 1 second delay

});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});