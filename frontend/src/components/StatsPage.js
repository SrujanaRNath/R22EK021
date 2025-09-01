import React, { useState } from "react";
import { getStats } from "../api";
import { TextField, Button, Box } from "@mui/material";

const StatsPage = () => {
  const [code, setCode] = useState("");
  const [stats, setStats] = useState(null);

  const fetchStats = async () => {
    try {
      const res = await getStats(code);
      setStats(res.data);
    } catch (err) {
      alert("Error fetching stats");
    }
  };

  return (
    <Box mt={4}>
      <TextField
        label="Enter Short Code"
        value={code}
        onChange={(e) => setCode(e.target.value)}
      />
      <Button onClick={fetchStats} variant="contained" sx={{ ml: 2 }}>
        Get Stats
      </Button>
      {stats && (
        <Box mt={2}>
          <p>Original URL: {stats.originalUrl}</p>
          <p>Total Clicks: {stats.totalClicks}</p>
          <p>Expiry: {stats.expiry || "No Expiry"}</p>
        </Box>
      )}
    </Box>
  );
};

export default StatsPage;
