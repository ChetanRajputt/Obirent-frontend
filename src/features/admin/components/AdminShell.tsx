"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Box, Button, CircularProgress, Container, Stack, Typography } from "@mui/material";
import { useSession } from "@/features/auth/hooks/useSession";

export function AdminShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { user, isLoading } = useSession();

  useEffect(() => {
    if (isLoading) return;
    if (!user) router.replace(`/login?next=${encodeURIComponent(pathname)}`);
    else if (user.role !== "admin") router.replace("/");
  }, [isLoading, pathname, router, user]);

  if (isLoading || !user || user.role !== "admin") {
    return (
      <Box sx={{ minHeight: "60dvh", display: "grid", placeItems: "center" }}>
        <CircularProgress aria-label="Checking administrator access" />
      </Box>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 3, md: 5 } }}>
      <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ justifyContent: "space-between", mb: 4 }}>
        <Box>
          <Typography variant="h4" component="h1" sx={{ fontWeight: 700 }}>
            Admin
          </Typography>
          <Typography color="text.secondary">Manage subscription plans and user access.</Typography>
        </Box>
        <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
          <Button href="/admin/plans">Plans</Button>
          <Button href="/admin/users">Users</Button>
        </Stack>
      </Stack>
      {children}
    </Container>
  );
}
