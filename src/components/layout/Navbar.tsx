"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { AppBar, Box, Button, Container, IconButton, Toolbar } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import AddIcon from "@mui/icons-material/Add";
import { Logo } from "@/components/ui/Logo";
import { mainNav } from "@/config/navigation";
import { LocationSelector } from "./LocationSelector";
import { MobileNav } from "./MobileNav";
import { SearchBar } from "./SearchBar";
import { AccountMenu } from "./AccountMenu";

export function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const pathname = usePathname();
  const showSearch = pathname !== "/"; // the home hero has its own prominent search

  return (
    <AppBar position="sticky" color="inherit" elevation={0} sx={{ borderBottom: 1, borderColor: "divider" }}>
      <Container maxWidth="xl">
        <Toolbar disableGutters sx={{ gap: 1.5, minHeight: { xs: 60, md: 68 } }}>
          <IconButton
            edge="start"
            aria-label="Open menu"
            onClick={() => setDrawerOpen(true)}
            sx={{ display: { md: "none" } }}
          >
            <MenuIcon />
          </IconButton>

          <Logo />

          <Box component="nav" aria-label="Primary" sx={{ display: { xs: "none", md: "flex" }, ml: 2 }}>
            {mainNav.map((item) => (
              <Button key={item.href} href={item.href} color="inherit" sx={{ color: "text.primary" }}>
                {item.label}
              </Button>
            ))}
          </Box>

          <Box sx={{ flex: 1, display: { xs: "none", md: showSearch ? "block" : "none" }, maxWidth: 520, mx: "auto" }}>
            <SearchBar />
          </Box>
          <Box sx={{ flex: 1, display: { xs: "block", md: showSearch ? "none" : "block" } }} />

          <Box sx={{ display: { xs: "none", sm: "block" } }}>
            <LocationSelector />
          </Box>
<Box sx={{ display: { xs: "none", md: "block" } }}>
  <AccountMenu />
</Box>

          <Button href="/dashboard/listings/new" variant="contained" startIcon={<AddIcon />}>
            List item
          </Button>
        </Toolbar>

        {showSearch && (
          <Box sx={{ display: { xs: "block", md: "none" }, pb: 1.5 }}>
            <SearchBar />
          </Box>
        )}
      </Container>
      <MobileNav open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </AppBar>
  );
}