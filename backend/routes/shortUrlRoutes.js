const express = require("express");
const router = express.Router();
const ShortUrl = require("../models/ShortUrl");

// POST /shorten - Create short URL
router.post("/shorten", async (req, res) => {
  try {
    const { longUrl } = req.body; // ✅ Use longUrl consistently
    if (!longUrl) {
      return res.status(400).json({ error: "URL is required" });
    }

    const shortCode = Math.random().toString(36).substring(2, 8);
    const shortUrl = `http://localhost:5000/${shortCode}`;

    const newUrl = new ShortUrl({
      originalUrl: longUrl, // store in DB as originalUrl
      shortUrl,
      shortCode
    });

    await newUrl.save();

    res.json({ originalUrl: longUrl, shortUrl });
  } catch (err) {
    console.error("Error in /shorten:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// GET /:shortCode - Redirect
router.get("/:shortCode", async (req, res) => {
  try {
    const url = await ShortUrl.findOne({ shortCode: req.params.shortCode });
    if (url) {
      return res.redirect(url.originalUrl);
    } else {
      return res.status(404).json({ error: "URL not found" });
    }
  } catch (err) {
    console.error("Error in redirect:", err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;

