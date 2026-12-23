import { Box, Container, Link as MuiLink, Stack, Typography } from "@mui/material";
import { Logo } from "@/components/ui/Logo";
import { footerNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <Box component="footer" sx={{ mt: 6, bgcolor: "background.paper", borderTop: 1, borderColor: "divider" }}>
      <Container maxWidth="xl" sx={{ py: 5 }}>
        <Box
          sx={{
            display: "grid",
            gap: 4,
            gridTemplateColumns: { xs: "1fr 1fr", md: "2fr 1fr 1fr 1fr" },
          }}
        >
          <Box sx={{ gridColumn: { xs: "1 / -1", md: "auto" } }}>
            <Logo />
            <Typography color="text.secondary" sx={{ mt: 1.5, maxWidth: 320 }}>
              {siteConfig.description}
            </Typography>
          </Box>

          {Object.entries(footerNav).map(([group, links]) => (
            <Box key={group} component="nav" aria-label={group}>
              <Typography variant="subtitle2" component="h2" sx={{ mb: 1.5 }}>
                {group}
              </Typography>
              <Stack spacing={1}>
                {links.map((link) => (
                  <MuiLink key={link.href} href={link.href} color="text.secondary" underline="hover" variant="body2">
                    {link.label}
                  </MuiLink>
                ))}
              </Stack>
            </Box>
          ))}
        </Box>

        <Typography variant="body2" color="text.secondary" sx={{ mt: 5 }}>
          © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
        </Typography>
      </Container>
    </Box>
  );
}