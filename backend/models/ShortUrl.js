const mongoose = require("mongoose");

const shortUrlSchema = new mongoose.Schema({
  originalUrl: { type: String, required: true },
  shortCode: { type: String, required: true, unique: true },
  expiry: { type: Date },
  clicks: [
    {
      timestamp: { type: Date, default: Date.now },
      referrer: String,
      ip: String,
      userAgent: String,
    },
  ],
}, { timestamps: true });

module.exports = mongoose.model("ShortUrl", shortUrlSchema);
