import { Box, Button, Typography } from "@mui/material";

export default function NotFound() {
  return (
    <Box sx={{ minHeight: "60dvh", display: "grid", placeItems: "center", textAlign: "center" }}>
      <div>
        <Typography variant="h3" gutterBottom>Page not found</Typography>
        <Button href="/" variant="contained">Back to home</Button>
      </div>
    </Box>
  );
}