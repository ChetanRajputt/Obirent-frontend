import { Box, Paper, Typography } from "@mui/material";
import { Logo } from "@/components/ui/Logo";

interface AuthCardProps {
  title: string;
  subtitle: string;
  footer: React.ReactNode;
  children: React.ReactNode;
}

export function AuthCard({ title, subtitle, footer, children }: AuthCardProps) {
  return (
    <Box sx={{ width: "100%", maxWidth: 440 }}>
      <Box sx={{ display: "flex", justifyContent: "center", mb: 3 }}>
        <Logo />
      </Box>
      <Paper variant="outlined" sx={{ p: { xs: 3, sm: 4 } }}>
        <Typography variant="h5" component="h1" sx={{ fontWeight: 700 }}>
          {title}
        </Typography>
        <Typography color="text.secondary" sx={{ mt: 0.5, mb: 3 }}>
          {subtitle}
        </Typography>
        {children}
      </Paper>
      <Typography variant="body2" color="text.secondary" align="center" sx={{ mt: 3 }}>
        {footer}
      </Typography>
    </Box>
  );
}