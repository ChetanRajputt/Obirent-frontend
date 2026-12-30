"use client";

import { useState } from "react";
import Image from "next/image";
import { Alert, Box, Button, Chip, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Link as MuiLink, Paper, Stack, Typography } from "@mui/material";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import { formatDate, formatPriceWithPeriod } from "@/utils/format";
import { getErrorMessage } from "@/utils/apiError";
import { useDeleteProductMutation } from "../api/productsApi";
import { getProductImageUrl, shouldBypassProductImageOptimization } from "../utils/productImageUrl";
import type { MyListing } from "../types";

export function ListingRow({ listing }: { listing: MyListing }) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteProduct, { isLoading, error }] = useDeleteProductMutation();

  const handleDelete = async () => {
    try {
      await deleteProduct(listing.id).unwrap();
      setDialogOpen(false);
    } catch {
      // The mutation error is shown in the confirmation dialog.
    }
  };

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
        <Image
          src={getProductImageUrl(listing.imageUrl)}
          alt=""
          fill
          unoptimized={shouldBypassProductImageOptimization(listing.imageUrl)}
          sizes="(max-width: 600px) 100vw, 120px"
          style={{ objectFit: "cover" }}
        />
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

      <Stack direction="row" sx={{ flexWrap: "wrap", gap: 1, alignItems: "center" }}>
        <Stack direction="row" sx={{ flexWrap: "wrap", gap: 1 }}>
          {listing.status === "published" ? (
            <Chip size="small" color="success" label="Published" />
          ) : (
            <Chip size="small" color="warning" label="Hidden from search" />
          )}
          <Chip size="small" variant="outlined" label={listing.isAvailable ? "Available" : "Unavailable"} />
        </Stack>
        <Button href={`/dashboard/listings/${listing.id}/edit`} size="small" startIcon={<EditOutlinedIcon />}>
          Edit
        </Button>
        <Button color="error" size="small" startIcon={<DeleteOutlinedIcon />} onClick={() => setDialogOpen(true)}>
          Delete
        </Button>
      </Stack>

      <Dialog open={dialogOpen} onClose={() => !isLoading && setDialogOpen(false)} aria-labelledby={`delete-listing-${listing.id}`}>
        <DialogTitle id={`delete-listing-${listing.id}`}>Delete this listing?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            “{listing.title}” and its photos will be permanently deleted. This cannot be undone.
          </DialogContentText>
          {error && <Alert severity="error" sx={{ mt: 2 }}>{getErrorMessage(error)}</Alert>}
        </DialogContent>
        <DialogActions>
          <Button color="inherit" disabled={isLoading} onClick={() => setDialogOpen(false)}>Cancel</Button>
          <Button color="error" disabled={isLoading} onClick={handleDelete}>
            {isLoading ? "Deleting…" : "Delete listing"}
          </Button>
        </DialogActions>
      </Dialog>
    </Paper>
  );
}