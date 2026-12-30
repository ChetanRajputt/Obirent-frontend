import Image from "next/image";
import { Box, Card, CardActionArea, CardContent, Chip, Stack, Typography } from "@mui/material";
import PlaceOutlinedIcon from "@mui/icons-material/PlaceOutlined";
import { formatPriceWithPeriod } from "@/utils/format";
import { getProductImageUrl, shouldBypassProductImageOptimization } from "../utils/productImageUrl";
import type { ProductSummary } from "../types";

export function ProductCard({ product }: { product: ProductSummary }) {
  return (
    <Card sx={{ height: "100%", minWidth: 0, overflow: "hidden" }}>
      <CardActionArea href={`/products/${product.id}`} sx={{ height: "100%", width: "100%", minWidth: 0 }}>
        <Box sx={{ position: "relative", aspectRatio: "4 / 3", bgcolor: "action.hover" }}>
          <Image
            src={getProductImageUrl(product.imageUrl)}
            alt={product.title}
            fill
            unoptimized={shouldBypassProductImageOptimization(product.imageUrl)}
            sizes="(max-width: 600px) 50vw, (max-width: 1200px) 33vw, 25vw"
            style={{ objectFit: "cover" }}
          />
          {!product.isAvailable && (
            <Chip label="Unavailable" size="small" sx={{ position: "absolute", top: 8, left: 8, bgcolor: "background.paper" }} />
          )}
        </Box>
        <CardContent sx={{ minWidth: 0 }}>
          <Typography variant="caption" color="text.secondary">
            {product.categoryName}
          </Typography>
          <Typography variant="subtitle1" component="h3" noWrap title={product.title} sx={{ fontWeight: 600 }}>
            {product.title}
          </Typography>
          <Typography
            variant="h6"
            color="primary"
            sx={{ mt: 0.5, fontWeight: 700, fontSize: { xs: "1rem", sm: "1.25rem" }, whiteSpace: "nowrap" }}
          >
            {formatPriceWithPeriod(product.price, product.period)}
          </Typography>
          <Stack direction="row" spacing={0.5} sx={{ mt: 1, alignItems: "center", color: "text.secondary" }}>
            <PlaceOutlinedIcon fontSize="small" />
            <Typography variant="body2">{product.city}</Typography>
          </Stack>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}