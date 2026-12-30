"use client";

import { Box, Divider, Drawer, List, ListItemButton, ListItemText, Typography } from "@mui/material";
import { Logo } from "@/components/ui/Logo";
import { mainNav } from "@/config/navigation";
import { useLogout } from "@/features/auth/hooks/useLogout";
import { useSession } from "@/features/auth/hooks/useSession";

interface MobileNavProps {
  open: boolean;
  onClose: () => void;
}

export function MobileNav({ open, onClose }: MobileNavProps) {
  const { user, isAuthenticated } = useSession();
  const { logout } = useLogout();

  const items = isAuthenticated
    ? [
        ...mainNav,
        { label: "My listings", href: "/dashboard/listings" },
        ...(user?.role === "admin" ? [{ label: "Admin", href: "/admin" }] : []),
      ]
    : [...mainNav, { label: "Login", href: "/login" }, { label: "Create account", href: "/register" }];

  return (
    <Drawer open={open} onClose={onClose} slotProps={{ paper: { sx: { width: 280 } } }}>
      <Box sx={{ p: 2 }}>
        <Logo />
        {user && (
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            {user.name}
          </Typography>
        )}
      </Box>
      <Divider />
      <List component="nav" aria-label="Main navigation">
        {items.map((item) => (
          <ListItemButton key={item.href} href={item.href} onClick={onClose}>
            <ListItemText primary={item.label} />
          </ListItemButton>
        ))}
      </List>
      {isAuthenticated && (
        <>
          <Divider />
          <List>
            <ListItemButton
              onClick={() => {
                onClose();
                void logout();
              }}
            >
              <ListItemText primary="Log out" />
            </ListItemButton>
          </List>
        </>
      )}
    </Drawer>
  );
}