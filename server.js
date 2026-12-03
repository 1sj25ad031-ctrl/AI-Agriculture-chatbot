const express = require("express");
const multer = require("multer");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

// Allow your GitHub Pages website
app.use(cors({
    origin: [
        "https://1sj25ad031-ctrl.github.io"
    ]
}));

app.use(express.json());

// Store uploaded images temporarily in memory
const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 10 * 1024 * 1024
    },
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith("image/")) {
            cb(null, true);
        } else {
            cb(new Error("Only image files are allowed."));
        }
    }
});

// Test backend
app.get("/", (req, res) => {
    res.send("AgriBot Backend is running successfully!");
});

// Crop disease detection
app.post("/api/diagnose", upload.single("image"), async (req, res) => {

    try {
        if (!req.file) {
            return res.status(400).json({
                error: "Please upload a crop image."
            });
        }

        const apiKey = process.env.PLANT_ID_API_KEY;

        if (!apiKey) {
            return res.status(500).json({
                error: "Plant.id API key is not configured."
            });
        }

        const base64Image = req.file.buffer.toString("base64");

        const response = await fetch(
            "https://api.plant.id/v3/health_assessment",
            {
                method: "POST",
                headers: {
                    "Api-Key": apiKey,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    images: [base64Image],
                    similar_images: true,
                    details: [
                        "local_name",
                        "description",
                        "treatment",
                        "cause",
                        "classification"
                    ]
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            console.error("Plant.id error:", data);

            return res.status(response.status).json({
                error: "Crop disease analysis failed. Please check your API key and credits.",
                details: data
            });
        }

        res.json({
            success: true,
            result: data.result || data
        });

    } catch (error) {
        console.error("Server error:", error);

        res.status(500).json({
            error: "Unable to analyze the crop image."
        });
    }
});

// Handle upload errors
app.use((error, req, res, next) => {
    res.status(400).json({
        error: error.message
    });
});

app.listen(PORT, () => {
    console.log(`AgriBot server running on port ${PORT}`);
});
