"use client";

import { Box, Button, Typography } from "@mui/material";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <Box sx={{ minHeight: "60dvh", display: "grid", placeItems: "center", textAlign: "center", gap: 2 }}>
      <div>
        <Typography variant="h4" gutterBottom>Something went wrong</Typography>
        <Typography color="text.secondary" sx={{ mb: 2 }}>
          An unexpected error occurred. Please try again.
        </Typography>
        <Button variant="contained" onClick={reset}>Try again</Button>
      </div>
    </Box>
  );
}