const ShortUrl = require("../models/ShortUrl");
const generateShortCode = require("../utils/generateShortCode");

exports.createShortUrl = async (req, res) => {
  try {
    const { url, validity, shortCode } = req.body;

    if (!url) return res.status(400).json({ error: "URL is required" });

    const finalCode = shortCode || generateShortCode(5);
    const expiryDate = validity ? new Date(Date.now() + validity * 60000) : null;

    const newUrl = await ShortUrl.create({
      originalUrl: url,
      shortCode: finalCode,
      expiry: expiryDate,
    });

    res.status(201).json({
      shortLink: `${req.protocol}://${req.get("host")}/${newUrl.shortCode}`,
      expiry: expiryDate,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.redirectUrl = async (req, res) => {
  try {
    const { code } = req.params;
    const shortUrl = await ShortUrl.findOne({ shortCode: code });

    if (!shortUrl) return res.status(404).json({ error: "URL not found" });

    if (shortUrl.expiry && shortUrl.expiry < new Date()) {
      return res.status(410).json({ error: "URL expired" });
    }

    shortUrl.clicks.push({
      referrer: req.get("Referrer") || "Direct",
      ip: req.ip,
      userAgent: req.get("User-Agent"),
    });
    await shortUrl.save();

    res.redirect(shortUrl.originalUrl);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getStats = async (req, res) => {
  try {
    const { code } = req.params;
    const shortUrl = await ShortUrl.findOne({ shortCode: code });

    if (!shortUrl) return res.status(404).json({ error: "URL not found" });

    res.json({
      totalClicks: shortUrl.clicks.length,
      originalUrl: shortUrl.originalUrl,
      expiry: shortUrl.expiry,
      clicks: shortUrl.clicks,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
