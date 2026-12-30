import { Alert, Stack, Typography } from "@mui/material";

export default function AdminHomePage() {
  return (
    <Stack spacing={2}>
      <Typography variant="h5" component="h2">Phase 1 management</Typography>
      <Alert severity="info">Manage plan details and user access. Plan checkout and subscription activation are not included.</Alert>
    </Stack>
  );
}
