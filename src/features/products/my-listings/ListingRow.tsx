import Image from "next/image";
import { Box, Chip, Link as MuiLink, Paper, Stack, Typography } from "@mui/material";
import { formatDate, formatPriceWithPeriod } from "@/utils/format";
import type { MyListing } from "../types";

export function ListingRow({ listing }: { listing: MyListing }) {
  return (
    <Paper
      component="li"
      variant="outlined"
      sx={{ display: "flex", flexDirection: { xs: "column", sm: "row" }, alignItems: { sm: "center" }, gap: 2, p: 1.5 }}
    >
      <Box
        sx={{
          position: "relative",
          flex: "0 0 auto",
          width: { xs: "100%", sm: 120 },
          aspectRatio: "4 / 3",
          borderRadius: 1.5,
          overflow: "hidden",
          bgcolor: "action.hover",
        }}
      >
        <Image src={listing.imageUrl} alt="" fill sizes="(max-width: 600px) 100vw, 120px" style={{ objectFit: "cover" }} />
      </Box>

      <Box sx={{ flex: 1, minWidth: 0 }}>
        <MuiLink
          href={`/products/${listing.id}`}
          underline="hover"
          color="text.primary"
          variant="subtitle1"
          noWrap
          sx={{ display: "block", fontWeight: 600 }}
        >
          {listing.title}
        </MuiLink>
        <Typography color="primary" sx={{ fontWeight: 700 }}>
          {formatPriceWithPeriod(listing.price, listing.period)}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {listing.categoryName} · {listing.city} · Listed {formatDate(listing.createdAt)}
        </Typography>
      </Box>

      <Stack direction="row" sx={{ flexWrap: "wrap", gap: 1 }}>
        {listing.status === "published" ? (
          <Chip size="small" color="success" label="Published" />
        ) : (
          <Chip size="small" color="warning" label="Hidden from search" />
        )}
        <Chip size="small" variant="outlined" label={listing.isAvailable ? "Available" : "Unavailable"} />
      </Stack>
    </Paper>
  );
}