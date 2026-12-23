import { Box } from "@mui/material";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";

/** Navbar + main + footer. Shared by the public site and the user dashboard. */
export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <Box sx={{ minHeight: "100dvh", display: "flex", flexDirection: "column" }}>
      <Navbar />
      <Box component="main" sx={{ flex: 1 }}>
        {children}
      </Box>
      <Footer />
    </Box>
  );
}