import { Box, Button, Container, Typography } from "@mui/material";

export function SubscriptionPromo() {
  return (
    <Box component="section" sx={{ py: { xs: 4, md: 6 } }}>
      <Container maxWidth="xl">
        <Box
          sx={{
            bgcolor: "primary.main",
            color: "primary.contrastText",
            borderRadius: 3,
            p: { xs: 3, md: 6 },
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            alignItems: { md: "center" },
            justifyContent: "space-between",
            gap: 3,
          }}
        >
          <Box sx={{ maxWidth: 560 }}>
            <Typography variant="h4" component="h2" sx={{ fontWeight: 700 }}>
              Have something to rent out?
            </Typography>
            <Typography sx={{ mt: 1, opacity: 0.9 }}>
              Subscribe to a plan to publish your listings and start earning from items you already own.
            </Typography>
          </Box>
          <Button href="/plans" variant="contained" color="secondary" size="large" sx={{ flexShrink: 0 }}>
            View plans
          </Button>
        </Box>
      </Container>
    </Box>
  );
}