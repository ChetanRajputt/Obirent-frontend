import { Alert, Box, Button, Card, Skeleton, Typography } from "@mui/material";
import type { ProductSummary } from "../types";
import { ProductCard } from "./ProductCard";

const gridSx = (compact: boolean) =>
  ({
    display: "grid",
    gap: { xs: 1.5, md: 2.5 },
    gridTemplateColumns: {
      xs: "repeat(2, 1fr)",
      md: compact ? "repeat(2, 1fr)" : "repeat(3, 1fr)",
      lg: compact ? "repeat(3, 1fr)" : "repeat(4, 1fr)",
    },
  }) as const;

interface ProductGridProps {
  products?: ProductSummary[];
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
  skeletonCount?: number;
  compact?: boolean;
  empty?: React.ReactNode;
}

function ProductCardSkeleton() {
  return (
    <Card>
      <Skeleton variant="rectangular" sx={{ aspectRatio: "4 / 3", height: "auto" }} />
      <Box sx={{ p: 2 }}>
        <Skeleton width="40%" />
        <Skeleton width="80%" height={28} />
        <Skeleton width="50%" height={32} />
        <Skeleton width="30%" />
      </Box>
    </Card>
  );
}

export function ProductGrid({
  products,
  isLoading,
  isError,
  onRetry,
  skeletonCount = 4,
  compact = false,
  empty = <Typography color="text.secondary">No products to show yet.</Typography>,
}: ProductGridProps) {
  if (isLoading) {
    return (
      <Box sx={gridSx(compact)} aria-busy="true">
        {Array.from({ length: skeletonCount }, (_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </Box>
    );
  }

  if (isError) {
    return (
      <Alert severity="error" action={<Button color="inherit" size="small" onClick={onRetry}>Retry</Button>}>
        We couldn&apos;t load products. Please try again.
      </Alert>
    );
  }

  if (!products?.length) return <>{empty}</>;

  return (
    <Box component="ul" sx={{ ...gridSx(compact), listStyle: "none", m: 0, p: 0 }}>
      {products.map((product) => (
        <li key={product.id}>
          <ProductCard product={product} />
        </li>
      ))}
    </Box>
  );
}