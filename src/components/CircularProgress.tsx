import React, { useEffect, useState } from "react";
import { CircularProgress, Typography, Box } from "@mui/material";

const CountdownTimer = ({ duration = 60, onComplete }) => {
  const [timeLeft, setTimeLeft] = useState(duration);
  const [progress, setProgress] = useState(100);

  useEffect(() => {
    if (timeLeft <= 0) {
      if (onComplete) onComplete();
      return;
    }
    const interval = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
      setProgress((prev) => prev - 100 / duration);
    }, 1000);
    return () => clearInterval(interval);
  }, [timeLeft, duration, onComplete]);

  return (
    <Box sx={{ position: "relative", display: "inline-flex" }}>
      <CircularProgress
        variant="determinate"
        value={progress}
        size={150}
        thickness={3}
        sx={{ color: "#FF5600" }}
      />
      <Box
        sx={{
          top: 0,
          left: 0,
          bottom: 0,
          right: 0,
          position: "absolute",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Typography variant="h6" sx={{ color: "#FF5600", fontWeight: "bold" }}>
          {`00:${timeLeft < 10 ? `0${timeLeft}` : timeLeft}`}
        </Typography>
      </Box>
    </Box>
  );
};

export default CountdownTimer;