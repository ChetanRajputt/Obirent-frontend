"use client";

import { useState } from "react";
import Link from "next/link";
import { Avatar, Button, Divider, IconButton, Menu, MenuItem, Skeleton, Typography } from "@mui/material";
import { useLogout } from "@/features/auth/hooks/useLogout";
import { useSession } from "@/features/auth/hooks/useSession";

export function AccountMenu() {
  const { user, isLoading } = useSession();
  const { logout } = useLogout();
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const close = () => setAnchor(null);

  // Reserves the space while the session loads, so the navbar doesn't jump.
  if (isLoading) return <Skeleton variant="rounded" width={72} height={36} />;

  if (!user) {
    return (
      <Button href="/login" color="inherit" sx={{ color: "text.primary" }}>
        Login
      </Button>
    );
  }

  return (
    <>
      <IconButton onClick={(e) => setAnchor(e.currentTarget)} aria-label="Account menu" aria-haspopup="menu" size="small">
        <Avatar sx={{ width: 34, height: 34, bgcolor: "primary.main", fontSize: 15 }}>{user.name.charAt(0)}</Avatar>
      </IconButton>
      <Menu anchorEl={anchor} open={Boolean(anchor)} onClose={close}>
        <MenuItem disabled sx={{ opacity: "1 !important", display: "block" }}>
          <Typography variant="subtitle2">{user.name}</Typography>
          <Typography variant="caption" color="text.secondary">
            {user.email}
          </Typography>
        </MenuItem>
        <Divider />
        <MenuItem component={Link} href="/dashboard/listings" onClick={close}>
          My listings
        </MenuItem>
        {user.role === "admin" && (
          <MenuItem component={Link} href="/admin" onClick={close}>
            Admin
          </MenuItem>
        )}
        <MenuItem
          onClick={() => {
            close();
            void logout();
          }}
        >
          Log out
        </MenuItem>
      </Menu>
    </>
  );
}