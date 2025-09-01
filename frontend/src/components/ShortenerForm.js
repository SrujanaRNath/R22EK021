import React, { useState } from "react";
import { createShortUrl } from "../api";
import { TextField, Button, Box } from "@mui/material";

const ShortenerForm = () => {
  const [url, setUrl] = useState("");
  const [shortLink, setShortLink] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await createShortUrl({ url });
      setShortLink(res.data.shortLink);
    } catch (err) {
      alert("Error creating short URL");
    }
  };

  return (
    <Box>
      <form onSubmit={handleSubmit}>
        <TextField
          label="Enter URL"
          fullWidth
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />
        <Button type="submit" variant="contained" sx={{ mt: 2 }}>
          Shorten
        </Button>
      </form>
      {shortLink && <p>Shortened URL: <a href={shortLink}>{shortLink}</a></p>}
    </Box>
  );
};

export default ShortenerForm;
