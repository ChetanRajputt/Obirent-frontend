import { Box, Typography } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutlineOutlined";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import { PageSection } from "@/components/ui/PageSection";

const steps = [
  { icon: SearchIcon, title: "Find what you need", text: "Search or browse by category and location to find items available near you." },
  { icon: ChatBubbleOutlineIcon, title: "Connect with the owner", text: "Send a rental enquiry, or contact the owner directly to agree on terms." },
  { icon: Inventory2OutlinedIcon, title: "Pick up and return", text: "Collect the item, use it for your rental period, and return it as agreed." },
];

export function HowItWorks() {
  return (
    <PageSection title="How Obirent works" subtitle="Renting is three simple steps">
      <Box sx={{ display: "grid", gap: 3, gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" } }}>
        {steps.map(({ icon: Icon, title, text }, index) => (
          <Box key={title}>
            <Box
              sx={{ width: 48, height: 48, borderRadius: 2, display: "grid", placeItems: "center", bgcolor: "primary.main", color: "primary.contrastText", mb: 2 }}
            >
              <Icon />
            </Box>
            <Typography variant="subtitle1" component="h3" sx={{ fontWeight: 700 }}>
              {index + 1}. {title}
            </Typography>
            <Typography color="text.secondary" sx={{ mt: 0.5 }}>
              {text}
            </Typography>
          </Box>
        ))}
      </Box>
    </PageSection>
  );
}