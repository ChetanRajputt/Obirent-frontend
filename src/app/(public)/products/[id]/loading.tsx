import { Box, Container, Skeleton, Stack } from "@mui/material";

export default function Loading() {
  return (
    <Container maxWidth="xl" sx={{ py: { xs: 2, md: 4 } }} aria-busy="true">
      <Skeleton width={240} sx={{ mb: 2 }} />
      <Box sx={{ display: "grid", gap: { xs: 3, md: 5 }, gridTemplateColumns: { xs: "1fr", md: "minmax(0, 3fr) minmax(0, 2fr)" } }}>
        <Skeleton variant="rounded" sx={{ width: "100%", maxWidth: 720, aspectRatio: "16 / 9", height: "auto" }} />
        <Stack spacing={2}>
          <Skeleton width="30%" height={28} />
          <Skeleton height={48} />
          <Skeleton width="45%" height={40} />
          <Skeleton variant="rounded" height={140} />
        </Stack>
      </Box>
    </Container>
  );
}