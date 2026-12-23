import { Box, Container, Typography } from "@mui/material";
import { SearchBar } from "@/components/layout/SearchBar";
import { PopularCategories } from "@/features/products/components/PopularCategories";

export function Hero() {
  return (
    <Box
      component="section"
      sx={{
        bgcolor: "background.paper",
        borderBottom: 1,
        borderColor: "divider",
        py: { xs: 6, md: 10 },
      }}
    >
      <Container maxWidth="lg" sx={{ maxWidth: 1100, textAlign: "center" }}>
        <Typography variant="h1" sx={{ fontSize: { xs: 34, md: 52 }, lineHeight: 1.12, mx: "auto" }}>
          Rent anything, <Box component="span" sx={{ color: "primary.main" }}>from people near you</Box>
        </Typography>
        <Typography color="text.secondary" sx={{ mt: 2, mb: { xs: 3, md: 4 }, fontSize: { xs: 16, md: 18 } }}>
          Cameras, tools, vehicles, furniture and more. Find what you need for a day, a week or a month.
        </Typography>
        <SearchBar size="large" />
        <Box sx={{ display: "flex", justifyContent: "center" }}>
          <PopularCategories />
        </Box>
      </Container>
    </Box>
  );
}