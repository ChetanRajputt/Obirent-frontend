import { Avatar, Box, Breadcrumbs, Chip, Container, Link as MuiLink, Paper, Stack, Typography } from "@mui/material";
import PlaceOutlinedIcon from "@mui/icons-material/PlaceOutlined";
import { formatDate, formatPrice, formatPriceWithPeriod } from "@/utils/format";
import type { ProductDetail } from "../../types";
import { ContactOwnerButton } from "./ContactOwnerButton";
import { ImageGallery } from "./ImageGallery";
import { OwnerListings } from "./OwnerListings";

export function ProductDetails({ product }: { product: ProductDetail }) {
  const { owner } = product;

  return (
    <>
      <Container maxWidth="xl" sx={{ py: { xs: 2, md: 4 } }}>
        <Breadcrumbs aria-label="Breadcrumb" sx={{ mb: 2 }}>
          <MuiLink href="/" color="inherit" underline="hover">
            Home
          </MuiLink>
          <MuiLink href={`/products?category=${product.categorySlug}`} color="inherit" underline="hover">
            {product.categoryName}
          </MuiLink>
          <Typography color="text.primary" aria-current="page" noWrap sx={{ maxWidth: 260 }}>
            {product.title}
          </Typography>
        </Breadcrumbs>

        <Box
          sx={{
            display: "grid",
            gap: { xs: 3, md: 5 },
            gridTemplateColumns: { xs: "1fr", md: "minmax(0, 3fr) minmax(0, 2fr)" },
            alignItems: "start",
          }}
        >
          <Stack spacing={4}>
            <ImageGallery images={product.images} title={product.title} />
            <Box component="section">
              <Typography variant="h6" component="h2" gutterBottom sx={{ fontWeight: 700 }}>
                Description
              </Typography>
              <Typography color="text.secondary" sx={{ whiteSpace: "pre-line" }}>
                {product.description}
              </Typography>
            </Box>
          </Stack>

          <Stack spacing={2.5} sx={{ position: { md: "sticky" }, top: { md: 92 } }}>
            <Paper variant="outlined" sx={{ p: 3 }}>
              <Stack spacing={2}>
                <Chip
                  size="small"
                  label={product.isAvailable ? "Available" : "Currently unavailable"}
                  color={product.isAvailable ? "success" : "default"}
                  sx={{ alignSelf: "flex-start" }}
                />
                <Typography variant="h4" component="h1" sx={{ fontWeight: 700 }}>
                  {product.title}
                </Typography>
                <Typography variant="h5" color="primary" sx={{ fontWeight: 700 }}>
                  {formatPriceWithPeriod(product.price, product.period)}
                </Typography>

                <Stack spacing={0.75} color="text.secondary">
                  <Typography variant="body2">
                    Security deposit:{" "}
                    {product.securityDeposit === null ? "Not required" : formatPrice(product.securityDeposit)}
                  </Typography>
                  <Stack direction="row" spacing={0.5} sx={{ alignItems: "center" }}>
                    <PlaceOutlinedIcon fontSize="small" />
                    <Typography variant="body2">{product.city}</Typography>
                  </Stack>
                  <Typography variant="body2">Listed on {formatDate(product.createdAt)}</Typography>
                </Stack>

                <ContactOwnerButton productId={product.id} owner={owner} productTitle={product.title} />
              </Stack>
            </Paper>

            <Paper variant="outlined" sx={{ p: 3 }}>
              <Typography variant="subtitle2" component="h2" sx={{ mb: 1.5 }}>
                Listed by
              </Typography>
              <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
                <Avatar sx={{ bgcolor: "primary.main" }}>{owner.name.charAt(0)}</Avatar>
                <Box>
                  <Typography sx={{ fontWeight: 600 }}>{owner.name}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Member since {formatDate(owner.memberSince)}
                  </Typography>
                </Box>
              </Stack>
            </Paper>
          </Stack>
        </Box>
      </Container>

      <OwnerListings ownerId={owner.id} ownerName={owner.name} excludeId={product.id} />
    </>
  );
}