"use client";

import { useState } from "react";
import {
  Alert,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import { getErrorMessage } from "@/utils/apiError";
import { useGetAdminUsersQuery, useSetUserBlockedMutation } from "../api/adminApi";
import type { AdminUser } from "../types";

export function UserManager() {
  const { data, isLoading, isError, refetch } = useGetAdminUsersQuery();
  const [setUserBlocked, mutation] = useSetUserBlockedMutation();
  const [selected, setSelected] = useState<AdminUser | null>(null);
  const [error, setError] = useState<string | null>(null);

  const confirm = async () => {
    if (!selected) return;
    setError(null);
    try {
      await setUserBlocked({ id: selected.id, isBlocked: !selected.isBlocked }).unwrap();
      setSelected(null);
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    }
  };

  return (
    <Stack spacing={2}>
      <Typography variant="h5" component="h2">Users</Typography>
      {isError && (
        <Alert severity="error" action={<Button color="inherit" size="small" onClick={refetch}>Retry</Button>}>
          Users couldn&apos;t be loaded.
        </Alert>
      )}
      {isLoading ? (
        <CircularProgress />
      ) : !data?.length ? (
        <Alert severity="info">There are no user accounts yet.</Alert>
      ) : (
        data.map((user) => (
          <Paper key={user.id} variant="outlined" sx={{ p: 2 }}>
            <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ justifyContent: "space-between", alignItems: { sm: "center" } }}>
              <Stack spacing={0.5}>
                <Typography variant="h6">{user.name}</Typography>
                <Typography color="text.secondary">{user.email}</Typography>
                <Typography variant="body2" color={user.isBlocked ? "error.main" : "success.main"}>
                  {user.isBlocked ? "Blocked" : "Active"}
                </Typography>
              </Stack>
              <Button color={user.isBlocked ? "primary" : "error"} onClick={() => { setError(null); setSelected(user); }}>
                {user.isBlocked ? "Unblock" : "Block"}
              </Button>
            </Stack>
          </Paper>
        ))
      )}

      <Dialog open={Boolean(selected)} onClose={() => !mutation.isLoading && setSelected(null)}>
        <DialogTitle>{selected?.isBlocked ? "Unblock user?" : "Block user?"}</DialogTitle>
        <DialogContent>
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
          <Typography>
            {selected?.isBlocked
              ? `${selected.name} will be able to sign in again.`
              : `${selected?.name} will be signed out, prevented from signing in, and their listings hidden from public results.`}
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setSelected(null)} disabled={mutation.isLoading}>Cancel</Button>
          <Button color={selected?.isBlocked ? "primary" : "error"} onClick={confirm} disabled={mutation.isLoading}>
            {mutation.isLoading ? "Saving…" : selected?.isBlocked ? "Unblock" : "Block user"}
          </Button>
        </DialogActions>
      </Dialog>
    </Stack>
  );
}
