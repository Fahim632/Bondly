import { Box, Stack, Typography } from "@mui/material";
import React from "react";

const Loading = ({ label }) => {
  return (
    <Stack alignItems="center" spacing={1.25} sx={{ py: 2 }}>
      <Box
        sx={{
          width: 68,
          height: 68,
          borderRadius: "50%",
          display: "grid",
          placeItems: "center",
          background:
            "radial-gradient(circle at 35% 25%, rgba(25, 118, 210, 0.16), rgba(25, 118, 210, 0.04))",
          border: "1px solid",
          borderColor: "divider",
          animation: "bondlyPulse 1.8s ease-in-out infinite",
          "@keyframes bondlyPulse": {
            "0%, 100%": {
              transform: "translateY(0)",
              boxShadow: "0 10px 28px rgba(15, 23, 42, 0.08)",
            },
            "50%": {
              transform: "translateY(-3px)",
              boxShadow: "0 16px 36px rgba(25, 118, 210, 0.18)",
            },
          },
        }}
      >
        <svg width="38" height="38" viewBox="0 0 48 48" aria-hidden="true">
          <path
            d="M14 18c0-5 4-9 10-9s10 4 10 9c0 8-10 8-10 17"
            fill="none"
            stroke="#1976d2"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M16 36h16M18 42h12"
            fill="none"
            stroke="#0f172a"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <circle cx="24" cy="18" r="4" fill="#1976d2" />
        </svg>
      </Box>
      <Typography color="text.secondary" sx={{ mb: 1, fontWeight: 700 }}>
        {label || "Thinking"}
      </Typography>
    </Stack>
  );
};

export default Loading;
