import { Link as MuiLink } from "@mui/material";
import KeyOutlinedIcon from "@mui/icons-material/KeyOutlined";
import { siteConfig } from "@/config/site";

export function Logo() {
  return (
    <MuiLink
      href="/"
      underline="none"
      color="primary"
      aria-label={`${siteConfig.name} home`}
      sx={{ display: "inline-flex", alignItems: "center", gap: 0.75, fontWeight: 800, fontSize: 22, letterSpacing: "-0.03em" }}
    >
      <KeyOutlinedIcon fontSize="inherit" />
      {siteConfig.name}
    </MuiLink>
  );
}