import { Box, Button, Container, Typography } from "@mui/material";

// Lives inside this route so the navbar and footer from the (public) layout still render.
export default function ProductNotFound() {
  return (
    <Container maxWidth="sm" sx={{ py: 10, textAlign: "center" }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 700 }}>
        Product not found
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        This listing may have been removed or is no longer available.
      </Typography>
      <Box>
        <Button href="/products" variant="contained">
          Browse all rentals
        </Button>
      </Box>
    </Container>
  );
}